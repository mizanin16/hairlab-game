// Условные регионы + примерные "паттерны" по элементам
export const REGIONS = [
    {
        id: "central_europe",
        title: "Центральная Европа",
        country: "Чехия",
        cityExamples: ["Прага", "Брно", "Пльзень"],
        description: "Умеренный климат, жёсткая вода, городская среда.",
        elements: {
            Ca: "high", // жесткая вода → часто выше кальций
            Mg: "low",
            Zn: "normal",
            Fe: "normal",
            Se: "low",
            Cu: "normal",
        },
    },
    {
        id: "north_europe",
        title: "Северная Европа",
        country: "Финляндия / Норвегия",
        cityExamples: ["Осло", "Хельсинки"],
        description: "Холодный климат, меньше солнечных дней.",
        elements: {
            Ca: "normal",
            Mg: "normal",
            Zn: "low",
            Fe: "low",
            Se: "low",
            Cu: "normal",
        },
    },
    {
        id: "south_europe",
        title: "Южная Европа",
        country: "Италия / Испания / Греция",
        cityExamples: ["Рим", "Барселона", "Афины"],
        description: "Мягкий климат, больше овощей и морепродуктов в рационе.",
        elements: {
            Ca: "normal",
            Mg: "normal",
            Zn: "normal",
            Fe: "normal",
            Se: "high",
            Cu: "normal",
        },
    },
    {
        id: "east_europe",
        title: "Восточная Европа",
        country: "Польша / Украина / Беларусь",
        cityExamples: ["Варшава", "Киев"],
        description: "Континентальный климат, перепады температур.",
        elements: {
            Ca: "high",
            Mg: "low",
            Zn: "low",
            Fe: "normal",
            Se: "low",
            Cu: "normal",
        },
    },
];

// Простейший "эмулятор" автоопределения по IP:
// в реале здесь будет запрос к API, а пока просто дефолтный регион
export function detectRegionMock() {
    // Можно потом рандомизировать
    return REGIONS[0];
}

// Поиск региона по строке (город/страна/название)
export function searchRegions(query) {
    if (!query) return REGIONS;
    const q = query.toLowerCase();
    return REGIONS.filter(
        (r) =>
            r.title.toLowerCase().includes(q) ||
            r.country.toLowerCase().includes(q) ||
            r.cityExamples.some((c) => c.toLowerCase().includes(q))
    );
}
