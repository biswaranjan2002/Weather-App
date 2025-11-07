package com.cfs.Weather_API.controller;

import com.cfs.Weather_API.dto.Root;
import com.cfs.Weather_API.dto.WeatherForeCast;
import com.cfs.Weather_API.dto.WeatherResponse;
import com.cfs.Weather_API.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin
@RestController
@RequestMapping("/weather")
public class WeatherController {

    @Autowired
    private WeatherService weatherService;

    @GetMapping("/{city}")
    public String getWeatherData(@PathVariable String city){
        return weatherService.test();
    }

    @GetMapping("/my/{city}")
    public WeatherResponse getWeather(@PathVariable String city){
        return weatherService.getData(city);
    }

    @GetMapping("/forecast")
    public WeatherForeCast getForeCast(@RequestParam String city, @RequestParam int days){
        return weatherService.getForecast(city, days);
    }

}
