import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    users: [],
    formData: {
      firstName: '',
      lastName: ''
    }
  }),

  actions: {
    async getUsers() {
      try {
        // Фиксированный список статусов для простоты
        const statusCodes = [200, 404, 500];
        
        // Создаем массив объектов с данными
        this.users = statusCodes.map(code => ({
          id: code,
          name: `Статус ${code}`,
          image: `https://http.cat/${code}.jpg`
        }));
      } catch (error) {
        console.error('Ошибка при получении данных:', error);
      }
    },

    async sendForm() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              title: this.formData.firstName,
              body: this.formData.lastName,
              userId: 1
            })
          }
        )
        
        await response.json();
        alert('Форма успешно отправлена');
      } catch (error) {
        console.error('Ошибка при отправке:', error);
      }
    }
  }
})
