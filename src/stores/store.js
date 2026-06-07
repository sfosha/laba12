import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    users: [],
    firstName: '',
    lastName: ''
  }),

  actions: {
    async getUsers() {
      try {
        // Получаем список популярных кодов статусов
        const statusCodes = [200, 404, 500, 403, 401];
        
        this.users = await Promise.all(statusCodes.map(async (code) => {
          const imageUrl = `https://http.cat/${code}.jpg`;
          return {
            id: code,
            name: `Статус ${code}`,
            image: imageUrl
          };
        }));
      } catch (error) {
        console.error('Ошибка при получении данных:', error);
      }
    },

    async sendForm() {
      const formObject = {
        title: this.firstName,
        body: this.lastName,
        userId: 1
      }

      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(formObject)
          }
        )
        
        const result = await response.json()
        console.log(result)
        alert('Форма успешно отправлена')
      } catch (error) {
        console.error('Ошибка при отправке формы:', error)
      }
    }
  }
})
