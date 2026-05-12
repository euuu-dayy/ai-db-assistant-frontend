import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8080/api/v1/ai',
})

export const askAiQuery = async (question) => {
  const response = await API.post('/query', {
    question,
  })

  return response.data
}