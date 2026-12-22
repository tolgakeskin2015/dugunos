import { STUDIO_SIZES, drawVideoFrame, loadStudioAssets, studioCanvas, studioDuration, type StudioSpec } from "./social-studio";

export class VideoUnsupported extends Error {}
const FPS = 30;

async function musicBuffer(kind: "romantik" | "enerjik", seconds: number): Promise<AudioBuffer> {
  const rate = 48_000;
  const ac = new OfflineAudioContext(2, Math.ceil(seconds * rate), rate);
  const data = await (await fetch(`/sosyal/muzik/${kind}.mp3`)).arrayBuffer();
  const src = ac.createBufferSource();
  src.buffer = await ac.decodeAudioData(data);
  src.loop = true;
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0, 0);
  gain.gain.linearRampToValueAtTime(0.9, 0.4);
  gain.gain.setValueAtTime(0.9, Math.max(0.5, seconds - 1.6));
  gain.gain.linearRampToValueAtTime(0, seconds);
  src.connect(gain).connect(ac.destination);
  src.start();
  return ac.startRendering();
}

/**
 * Tasarımı tarayıcıda MP4 videoya (H.264 + AAC) çevirir. Dosya bilgisayardan çıkmadan üretilir, ücretli bir
 * video servisi kullanılmaz. Güncel Chrome, Edge ve Safari destekler.
 */
export async function renderVideo(spec: StudioSpec, onProgress: (ratio: number) => void, signal?: AbortSignal): Promise<{ video: Blob; cover: Blob }> {
  const mb = await import("mediabunny");
  const { w, h } = STUDIO_SIZES[spec.size];
  const bitrate = 6_000_000;
  const music = spec.music && spec.music !== "yok" ? spec.music : null;
  if (!(await mb.canEncodeVideo("avc", { width: w, height: h, bitrate })) || (music && !(await mb.canEncodeAudio("aac", { numberOfChannels: 2, sampleRate: 48_000, bitrate: 128_000 }))))
    throw new VideoUnsupported("Bu tarayıcı video oluşturamıyor. Paneli bilgisayarda güncel Chrome ya da Edge ile açın.");

  const assets = await loadStudioAssets(spec);
  const seconds = studioDuration(spec);
  const frames = Math.round(seconds * FPS);
  const { canvas, ctx } = studioCanvas(spec.size);
  const target = new mb.BufferTarget();
  const output = new mb.Output({ format: new mb.Mp4OutputFormat({ fastStart: "in-memory" }), target });
  const video = new mb.CanvasSource(canvas, { codec: "avc", bitrate, keyFrameInterval: 2 });
  output.addVideoTrack(video, { frameRate: FPS });
  const audio = music ? new mb.AudioBufferSource({ codec: "aac", bitrate: 128_000 }) : null;
  if (audio) output.addAudioTrack(audio);
  try {
    await output.start();
    if (audio && music) {
      await audio.add(await musicBuffer(music, seconds));
      audio.close();
    }
    for (let i = 0; i < frames; i++) {
      if (signal?.aborted) throw new DOMException("İptal edildi", "AbortError");
      drawVideoFrame(ctx, spec, assets, i / FPS);
      await video.add(i / FPS, 1 / FPS);
      if (i % 10 === 0) {
        onProgress(i / frames);
        await new Promise((r) => setTimeout(r)); // arayüz donmasın
      }
    }
    video.close();
    await output.finalize();
  } catch (e) {
    await output.cancel().catch(() => undefined);
    throw e;
  }
  // Kapak: ilk slaydın yazıları tamamlanmış hâli
  drawVideoFrame(ctx, spec, assets, Math.min(2.6, seconds / 2));
  const cover = await new Promise<Blob>((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("Kapak oluşturulamadı."))), "image/jpeg", 0.9));
  onProgress(1);
  return { video: new Blob([target.buffer!], { type: "video/mp4" }), cover };
}
