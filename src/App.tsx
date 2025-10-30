import { useState } from 'react'
import './App.css'
import AddExam from './component/AddExam'
import AllExam from './component/AllExam'

function App() {
  const [activeTab, setActiveTab] = useState<'add' | 'all'>('all');

  return (
    <>
      <div style={{ padding: '20px' }}>
        <nav style={{ 
          marginBottom: '30px', 
          borderBottom: '1px solid #ddd', 
          paddingBottom: '10px' 
        }}>
          <button
            onClick={() => setActiveTab('add')}
            style={{
              padding: '10px 20px',
              marginRight: '10px',
              backgroundColor: activeTab === 'add' ? '#007bff' : '#f8f9fa',
              color: activeTab === 'add' ? 'white' : '#333',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Add Exam
          </button>
          <button
            onClick={() => setActiveTab('all')}
            style={{
              padding: '10px 20px',
              backgroundColor: activeTab === 'all' ? '#007bff' : '#f8f9fa',
              color: activeTab === 'all' ? 'white' : '#333',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            All Exams
          </button>
        </nav>

        {activeTab === 'add' && <AddExam />}
        {activeTab === 'all' && <AllExam />}
      </div>
    </>
  )
}

export default App
