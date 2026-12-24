/**
 * Mesajlarda açık küfür ve hakaret süzgeci (saf; birim testi vardır). Bilerek dar tutulur: yalnızca başka anlama
 * gelmeyen sözcükler tam sözcük olarak aranır. Gerisi "Bildir" ve "Engelle" ile çözülür.
 */
const WORDS = ["orospu", "orospunun", "piç", "piçler", "siktir", "sikerim", "sikeyim", "siktiğimin", "amına", "amınakoyim", "amcık", "yarrak", "yarrağım", "ibne", "kahpe", "kaltak", "gavat", "pezevenk", "puşt", "şerefsiz", "şerefsizler", "götveren"];
const SET = new Set(WORDS);

export function hasAbusiveText(text: string): boolean {
  return text
    .toLocaleLowerCase("tr-TR")
    .split(/[^\p{L}]+/u)
    .some((w) => SET.has(w));
}
