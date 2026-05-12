import axios from 'axios'

const API = axios.create({
  baseURL: 'https://ai-db-assistant-backend-new.onrender.com/api/v1/ai',
})

export const askAiQuery = async (question) => {
  const response = await API.post('/query', {
    question,
  })

  return response.data
}