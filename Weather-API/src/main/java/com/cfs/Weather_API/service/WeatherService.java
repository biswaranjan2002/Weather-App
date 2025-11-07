package com.cfs.Weather_API.service;


import com.cfs.Weather_API.dto.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;

@Service
public class WeatherService {

    @Value("${weather.api.key}")
    private String apiKey;

    @Value("${weather.api.url}")
    private String apiUrl;

    @Value("${weather.api.forecast.url}")
    private String apiForeCastUrl;

    public String test(){
        return "Bhai bhai";
    }

    private RestTemplate template= new RestTemplate();
    public WeatherResponse getData(String city){
        String url = apiUrl + "?key=" + apiKey + "&q=" + city;
        Root response = template.getForObject(url, Root.class);
        WeatherResponse weatherResponse = new WeatherResponse();

        String text = response.getCurrent().getCondition().getText();
        weatherResponse.setCondition(text);

        weatherResponse.setCity(response.getLocation().name);
        weatherResponse.setCountry(response.getLocation().country);
        weatherResponse.setRegion(response.getLocation().region);
        weatherResponse.setTemperature(response.getCurrent().getTemp_c());

        return weatherResponse;
    }

    public WeatherForeCast getForecast(String city, int days){
        WeatherResponse weatherResponse =getData(city);
        WeatherForeCast response = new WeatherForeCast();
        response.setWeatherResponse(weatherResponse);

        List<DaysTemp> dayList = new ArrayList<>();
        String url = apiForeCastUrl + "?key=" + apiKey + "&q=" + city + "&days="+days;
        Root apiResponse = template.getForObject(url, Root.class);
        Forecast forecast = apiResponse.getForecast();
        ArrayList<Forecastday> forecastday =forecast.getForecastday();

        for(Forecastday day: forecastday){
            DaysTemp d = new DaysTemp();
            d.setDate(day.getDate());
            d.setMinTemp(day.getDay().mintemp_c);
            d.setAvgTemp(day.getDay().avgtemp_c);
            d.setMaxTemp(day.getDay().maxtemp_c);
            dayList.add(d);
        }

        response.setDaysTemp(dayList);
        return response;
    }

}
