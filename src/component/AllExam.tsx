import { useState, useEffect } from 'react';

interface Choice {
    examId: number;
    number: number;
    answer: string;
    isCorrect: boolean;
}

interface Exam {
    id: number;
    question: string;
    choices: Choice[];
}

interface ApiResponse {
    data: Exam[];
}

export default function AllExam() {
    const [exams, setExams] = useState<Exam[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedChoices, setSelectedChoices] = useState<{[examId: string]: number}>({});

    useEffect(() => {
        fetchExams();
    }, []);

    const handleChoiceClick = (examId: number, choiceNumber: number) => {
        setSelectedChoices(prev => ({
            ...prev,
            [examId]: choiceNumber
        }));
    };

    const fetchExams = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:3000/api/v1/exam');
            
            if (!response.ok) {
                throw new Error('Failed to fetch exams');
            }
            
            const apiResponse: ApiResponse = await response.json();
            setExams(apiResponse.data || []);
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div style={{ padding: '20px', textAlign: 'center' }}>
                <h2>Loading exams...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ padding: '20px', textAlign: 'center' }}>
                <h2>Error</h2>
                <p style={{ color: 'red' }}>{error}</p>
                <button 
                    onClick={fetchExams}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>All Exams ({exams.length})</h2>
                <button 
                    onClick={fetchExams}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Refresh
                </button>
            </div>

            {exams.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                    <h3>No exams found</h3>
                    <p>There are no exams available at the moment.</p>
                </div>
            ) : (
                <div>
                    {exams.map((exam, index) => (
                        <div 
                            key={exam.id || index} 
                            style={{
                                border: '1px solid #ddd',
                                borderRadius: '8px',
                                padding: '20px',
                                marginBottom: '20px',
                                backgroundColor: '#f8f9fa'
                            }}
                        >
                            <h3 style={{ marginBottom: '15px', color: '#333' }}>
                                Question {index + 1}: {exam.question}
                            </h3>
                            
                            <div style={{ marginLeft: '20px' }}>
                                <h4 style={{ marginBottom: '10px', color: '#666' }}>Choices:</h4>
                                {exam.choices.map((choice, choiceIndex) => {
                                    const isSelected = selectedChoices[exam.id] === choice.number;
                                    const showResult = isSelected;
                                    
                                    let backgroundColor = '#fff';
                                    let borderColor = '#dee2e6';
                                    let textColor = '#333';
                                    
                                    if (showResult) {
                                        if (choice.isCorrect) {
                                            backgroundColor = '#d4edda'; // Green for correct
                                            borderColor = '#c3e6cb';
                                            textColor = '#155724';
                                        } else {
                                            backgroundColor = '#f8d7da'; // Red for wrong
                                            borderColor = '#f5c6cb';
                                            textColor = '#721c24';
                                        }
                                    }
                                    
                                    return (
                                        <div 
                                            key={choice.number}
                                            onClick={() => handleChoiceClick(exam.id, choice.number)}
                                            style={{
                                                padding: '8px 12px',
                                                margin: '5px 0',
                                                borderRadius: '4px',
                                                backgroundColor,
                                                border: `1px solid ${borderColor}`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                cursor: 'pointer',
                                                transition: 'all 0.2s ease'
                                            }}
                                        >
                                            <span style={{ 
                                                fontWeight: 'bold', 
                                                marginRight: '10px',
                                                color: textColor
                                            }}>
                                                {String.fromCharCode(65 + choiceIndex)}:
                                            </span>
                                            <span style={{ color: textColor }}>
                                                {choice.answer}
                                            </span>
                                            {showResult && choice.isCorrect && (
                                                <span style={{ 
                                                    marginLeft: '10px', 
                                                    color: textColor,
                                                    fontWeight: 'bold'
                                                }}>
                                                    ✓ Correct
                                                </span>
                                            )}
                                            {showResult && !choice.isCorrect && (
                                                <span style={{ 
                                                    marginLeft: '10px', 
                                                    color: textColor,
                                                    fontWeight: 'bold'
                                                }}>
                                                    ✗ Wrong
                                                </span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
