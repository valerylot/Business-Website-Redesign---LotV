const BASE_URL = "http://localhost:5121/api";


export const categoriesFetch = async (id) => {
      const res = await fetch(`${BASE_URL}/category/getbyid/${id}`);
      console.log(res.status, res.ok);

      if(res.status === 404){
        throw new Error("No category with that Id found. Check console.")
      }

      if(!res.ok) {
        throw new Error(`Server errror: ${res.status}`);
      }

      return await res.json();
      console.log(res.json());
}

export const restaurantFetch = async (id) => {
      const res = await fetch(`${BASE_URL}/restaurant/getbyid/${id}`);
      console.log(res.status, res.ok);

      if(res.status === 404){
        throw new Error("No category with that Id found. Check console.")
      }

      if(!res.ok) {
        throw new Error(`Server errror: ${res.status}`);
      }

      return await res.json();
      console.log(res.json());
}

export const menuFetch = async (id) => {
      const res = await fetch(`${BASE_URL}/menu/getbyid/${id}`);
      console.log(res.status, res.ok);

      if(res.status === 404){
        throw new Error("No category with that Id found. Check console.")
      }

      if(!res.ok) {
        throw new Error(`Server errror: ${res.status}`);
      }
       
      return await res.json();
      console.log(res.json());
}