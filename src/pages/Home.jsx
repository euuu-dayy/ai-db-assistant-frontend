import { useState } from 'react'
import { motion } from 'framer-motion'
import { Database, Sparkles, SendHorizontal } from 'lucide-react'
import toast from 'react-hot-toast'

import { askAiQuery } from '../api/aiApi'
import AnimatedBackground from '../components/AnimatedBackground'
import ResultTable from '../components/ResultTable'

const Home = () => {
  const [question, setQuestion] = useState('')

  const [loading, setLoading] = useState(false)

  const [response, setResponse] = useState(null)

  const handleSubmit = async () => {
    if (!question.trim()) {
      toast.error('Please enter a question')
      return
    }
    try {
      setLoading(true)

      const res = await askAiQuery(question)

      setResponse(res.data)

      toast.success('Query executed successfully')
    } catch (error) {
      console.error(error)

      toast.error(
        error?.response?.data?.message ||
        'Something went wrong'
      )
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden px-4 py-10">
      <AnimatedBackground />

      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Database className="text-blue-400 w-10 h-10" />

            <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              AI DB Assistant
            </h1>
          </div>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Ask questions in simple English and let AI generate
            intelligent SQL queries dynamically.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-2xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-blue-400" />
            <h2 className="text-xl font-semibold text-white">
              AI Query Console
            </h2>
          </div>

          <textarea
            rows={4}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Example: Find employees working on more than one project"
            className="w-full bg-slate-900/80 border border-white/10 rounded-2xl p-5 text-white outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
          <div className="flex justify-end mt-5">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-blue-500/30 transition-all"
            >
              {loading ? 'Processing...' : 'Ask AI'}
              <SendHorizontal size={18} />
            </motion.button>
          </div>
        </motion.div>
        {response && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-10 space-y-6"
          >
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
              <h3 className="text-lg font-bold text-blue-300 mb-4">
                Generated SQL
              </h3>

              <div className="bg-slate-900 rounded-2xl p-5 overflow-auto border border-white/10">
                <pre className="text-green-400 whitespace-pre-wrap break-words">
                  {response.generatedSql}
                </pre>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
              <h3 className="text-lg font-bold text-blue-300 mb-4">
                Query Results
              </h3>

              <ResultTable data={response.result} />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Home