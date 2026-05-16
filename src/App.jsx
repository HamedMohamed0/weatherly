//import ShadCn Components
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ModeToggle } from "./components/mode-toggle";
import { ComboboxPopup } from "./components/menu";
// Axios Import and useEffect, useState
import axios from "axios";
import { useEffect, useState } from "react";
// React I18next Import
import { useTranslation } from "react-i18next";
import countries from "i18n-iso-countries";
import en from "i18n-iso-countries/langs/en.json";
import ar from "i18n-iso-countries/langs/ar.json";
countries.registerLocale(en);
countries.registerLocale(ar);

// Dayjs Import
import dayjs from "dayjs";
import "dayjs/locale/ar";

import allcountries from "@/data/allcountries.json";
function App() {
  // Weather State
  const [weatherData, setWeatherData] = useState({
    temp: null,
    feelDay: null,
    highTemp: null,
    lowTemp: null,
    icon: null,
  });

  // Date And Langage State
  const [date, setDate] = useState(() => dayjs().format("MMMM D YYYY, h:mm A"));
  const { t, i18n } = useTranslation();
  const [lang, setLang] = useState(i18n.language);
  const direction = lang === "en" ? "ltr" : "rtl";
  // Country State
  const [country, setCountry] = useState(allcountries[0]);
  // Axios Cancel Token
  let axiosCancel = null;

  // Axios Get Request Effect
  useEffect(() => {
    axios
      .get(
        `https://api.weatherapi.com/v1/forecast.json?key=7edb0009f92c4a4aa8f100843262904&q=${country.name.common}&aqi=no`,
        {
          cancelToken: new axios.CancelToken((cancel) => {
            axiosCancel = cancel;
          }),
        },
      )
      .then((res) => {
        setWeatherData({
          temp: Math.round(res.data.current.temp_c),
          feelDay: res.data.current.condition.text,
          highTemp: Math.round(res.data.forecast.forecastday[0].day.maxtemp_c),
          lowTemp: Math.round(res.data.forecast.forecastday[0].day.mintemp_c),
          icon: res.data.current.condition.icon,
        });
      })
      .catch((err) => {
        console.log(err);
      });
    return () => {
      axiosCancel();
    };
  }, [country]);

  // Change Langage Function
  const changeLang = () => {
    const newLang = i18n.language === "en" ? "ar" : "en";
    setLang(newLang);
    dayjs.locale(newLang);
    i18n.changeLanguage(newLang);
  };

  //refash data and time
  useEffect(() => {
    dayjs.locale(i18n.language);
    const updateTime = () => {
      setDate(dayjs().format("MMMM D YYYY, h:mm A"));
    };
    updateTime();
    let interval;
    const timeout = setTimeout(
      () => {
        updateTime();
        interval = setInterval(updateTime, 60000);
      },
      (60 - dayjs().second()) * 1000,
    );
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [i18n.language]);

  // Return Statement
  return (
    <>
      <main className="flex flex-col gap-4">
        <Card
          size="md"
          className="mx-auto w-xs sm:w-xl"
          style={{ direction }}
        >
          <CardHeader className="flex justify-between items-center">
            <div className="title flex flex-col gap-2">
              <CardTitle className="flex items-center gap-2">
                <h1 className="text-3xl sm:text-5xl font-black">{countries.getName(country.cca2, lang)}</h1>
              </CardTitle>
              <CardDescription>{date}</CardDescription>
            </div>
            <img
              className="w-14"
              src={weatherData.icon}
            />
          </CardHeader>
          <hr />
          <CardContent className={"flex justify-between items-center"}>
            <div className="text flex flex-col gap-4">
              <h2 className="text-3xl sm:text-5xl font-bold">
                {weatherData.temp}
                <sup>°C</sup>
              </h2>

              <p className="text-lg text-muted-foreground">
                {t(`weather.${weatherData.feelDay}`)}
              </p>

              <div className="temp flex gap-4">
                <div className="flex gap-1">
                  <p>{t(`High`)}:</p>
                  <span>
                    {weatherData.highTemp}
                    <sup>°C</sup> 
                  </span>
                </div>
                <div className="flex gap-1">
                  <p>{t(`Low`)}:</p>
                  <span>
                    {weatherData.lowTemp}
                    <sup>°C</sup> 
                  </span>
                </div>
              </div>
            </div>
            <div className="text-7xl sm:text-9xl">☁️</div>
          </CardContent>
          <CardFooter>
            <ComboboxPopup onCountryChange={setCountry} />
          </CardFooter>
        </Card>
        <div className="buttons flex justify-between">
          <ModeToggle />
          <Button className={"cursor-pointer"} onClick={changeLang}>
            {i18n.language === "en" ? "العربية" : "English"}
          </Button>
        </div>
      </main>
    </>
  );
}

export default App;
