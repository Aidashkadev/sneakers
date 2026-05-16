const BASE_URL = "https://69f9b639c509a40d3aa3208f.mockapi.io/api/sneakers/sneakers";

const sneakersService = {
  getAll: async () => {
    const response = await fetch(BASE_URL);
    if (!response.ok) throw new Error("Ошибка загрузки кроссовок");
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) throw new Error("Кроссовок не найден");
    return response.json();
  },

  create: async (sneaker) => {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sneaker),
    });
    if (!response.ok) throw new Error("Ошибка создания");
    return response.json();
  },

  update: async (id, sneaker) => {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sneaker),
    });
    if (!response.ok) throw new Error("Ошибка обновления");
    return response.json();
  },

  delete: async (id) => {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Ошибка удаления");
    return id;
  },
};

export default sneakersService;