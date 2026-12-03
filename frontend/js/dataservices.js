const BASE_URL = "http://localhost:5121/api";
export const categoriesFetch = async () => {
    const res = await fetch(`${BASE_URL}/category`);
    console.log(res.status, res.ok);
    if (res.status === 404) {
        throw new Error("No category with that Id found. Check console.");
    }
    if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
    }
    const data = await res.json();
    console.log(data[0].name);
    return data;
};
categoriesFetch();
export const restaurantFetch = async () => {
    const res = await fetch(`${BASE_URL}/restaurant`);
    console.log(res.status, res.ok);
    if (res.status === 404) {
        throw new Error("No category with that Id found. Check console.");
    }
    if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
    }
    const data = await res.json();
    console.log(data[0].name);
    return data;
};
restaurantFetch();
export const menuFetch = async () => {
    const res = await fetch(`${BASE_URL}/menu`);
    console.log(res.status, res.ok);
    if (res.status === 404) {
        throw new Error("No category with that Id found. Check console.");
    }
    if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
    }
    const data = await res.json();
    console.log(data[0].name);
    return data;
};
menuFetch();
