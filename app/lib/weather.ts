const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

export async function getWeather(city: string): Promise<WeatherData> {
    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    )
    if (!res.ok) {
        throw new Error("Failed to fetch weather data");
    }
    return res.json();
}

export interface WeatherData {
    name:string
    main: { 
        temp: number; 
        humidity: number; 
    };
    weather: { 
        description: string; 
        icon: string; 
    }[];
    wind: { 
        speed: number; 
    };
}

//This makes your app safe, readable, and scalable (important for your SaaS mindset).
    