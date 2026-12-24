"use client";
import { FieldError } from "@/components/ui/form";
import { useEffect, useState } from "react";

export function useDistricts(cityId: string | number | undefined) {
  const [list, setList] = useState<{ id: number; name: string; slug: string }[]>([]);
  useEffect(() => {
    if (!cityId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setList([]);
      return;
    }
    let alive = true;
    fetch(`/api/v1/geo/districts?il=${cityId}`)
      .then((r) => r.json())
      .then((j) => alive && setList(j.data ?? []))
      .catch(() => alive && setList([]));
    return () => {
      alive = false;
    };
  }, [cityId]);
  return list;
}

/** İl seçimine bağlı ilçe seçici (formlarda kullanılır). */
export function CityDistrictFields({
  cities,
  cityName = "cityId",
  districtName = "districtId",
  defaultCity,
  defaultDistrict,
  required,
  selectClass,
  cityLabel,
  districtLabel,
}: {
  cities: { id: number; name: string }[];
  cityName?: string;
  districtName?: string;
  defaultCity?: number | string;
  defaultDistrict?: number | string;
  required?: boolean;
  selectClass: string;
  cityLabel?: React.ReactNode;
  districtLabel?: React.ReactNode;
}) {
  const [city, setCity] = useState(defaultCity ? String(defaultCity) : "");
  const districts = useDistricts(city);
  return (
    <>
      <div>
        {cityLabel}
        <select id={cityName} name={cityName} required={required} value={city} onChange={(e) => setCity(e.target.value)} className={selectClass}>
          <option value="">İl seçin</option>
          {cities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <FieldError name={cityName} />
      </div>
      <div>
        {districtLabel}
        <select id={districtName} name={districtName} required={required} defaultValue={defaultDistrict ? String(defaultDistrict) : ""} key={`${city}:${districts.length}`} disabled={!city} className={selectClass}>
          <option value="">{city ? "İlçe seçin" : "Önce il seçin"}</option>
          {districts.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
        <FieldError name={districtName} />
      </div>
    </>
  );
}
