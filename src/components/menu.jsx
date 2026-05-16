"use client";

import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/components/ui/combobox";
import { useState } from "react";
import countries from "@/data/allcountries.json";


export function ComboboxPopup({onCountryChange}) {
  const [value, setValue] = useState(countries[0].name.common);
  return (
    <>
      <Combobox
        items={countries}
        value={value}
        onValueChange={(v) => {
          setValue(v.name.common);
          onCountryChange(v);
        }}
      >
        <ComboboxTrigger
          render={
            <Button
              variant="outline"
              className="w-full justify-between font-normal"
            >
              <ComboboxValue />
            </Button>
          }
        />
        <ComboboxContent>
          <ComboboxInput showTrigger={false} placeholder="Search" />
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item.cca2} value={item}>
                {item.name.common}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </>
  );
}
