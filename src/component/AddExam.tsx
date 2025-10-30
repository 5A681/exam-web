
import { useState } from 'react';

export default function AddExam(){
    const [formData, setFormData] = useState({
        question: '',
        choiceA: '',
        choiceB: '',
        choiceC: '',
        choiceD: '',
        correctAnswer: 1 // Default to choice A
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: field === 'correctAnswer' ? parseInt(value) : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!formData.question.trim() || !formData.choiceA.trim() || 
            !formData.choiceB.trim() || !formData.choiceC.trim() || !formData.choiceD.trim()) {
            alert('Please fill in all fields');
            return;
        }

        setIsSubmitting(true);

        const requestData = {
            question: formData.question,
            choices: [
                {
                    number: 1,
                    answer: formData.choiceA,
                    isCorrect: formData.correctAnswer === 1
                },
                {
                    number: 2,
                    answer: formData.choiceB,
                    isCorrect: formData.correctAnswer === 2
                },
                {
                    number: 3,
                    answer: formData.choiceC,
                    isCorrect: formData.correctAnswer === 3
                },
                {
                    number: 4,
                    answer: formData.choiceD,
                    isCorrect: formData.correctAnswer === 4
                }
            ]
        };

        try {
            const response = await fetch('http://localhost:3000/api/v1/exam', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestData)
            });

            if (response.ok) {
                alert('Question added successfully!');
                // Reset form
                setFormData({
                    question: '',
                    choiceA: '',
                    choiceB: '',
                    choiceC: '',
                    choiceD: '',
                    correctAnswer: 1
                });
            } else {
                alert('Failed to add question. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h2>Add Question</h2>
            
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label>
                        Question Text:
                        <textarea
                            value={formData.question}
                            onChange={(e) => handleInputChange('question', e.target.value)}
                            style={{ 
                                width: '100%', 
                                padding: '8px', 
                                marginTop: '5px',
                                minHeight: '80px',
                                border: '1px solid #ccc',
                                borderRadius: '4px'
                            }}
                            placeholder="Enter your question here..."
                        />
                    </label>
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>
                        <input
                            type="radio"
                            name="correctAnswer"
                            checked={formData.correctAnswer === 1}
                            onChange={() => handleInputChange('correctAnswer', '1')}
                            style={{ marginRight: '8px' }}
                        />
                        Choice A:
                    </label>
                    <input
                        type="text"
                        value={formData.choiceA}
                        onChange={(e) => handleInputChange('choiceA', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px',
                            marginTop: '5px',
                            border: '1px solid #ccc',
                            borderRadius: '4px'
                        }}
                        placeholder="Enter choice A"
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>
                        <input
                            type="radio"
                            name="correctAnswer"
                            checked={formData.correctAnswer === 2}
                            onChange={() => handleInputChange('correctAnswer', '2')}
                            style={{ marginRight: '8px' }}
                        />
                        Choice B:
                    </label>
                    <input
                        type="text"
                        value={formData.choiceB}
                        onChange={(e) => handleInputChange('choiceB', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px',
                            marginTop: '5px',
                            border: '1px solid #ccc',
                            borderRadius: '4px'
                        }}
                        placeholder="Enter choice B"
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>
                        <input
                            type="radio"
                            name="correctAnswer"
                            checked={formData.correctAnswer === 3}
                            onChange={() => handleInputChange('correctAnswer', '3')}
                            style={{ marginRight: '8px' }}
                        />
                        Choice C:
                    </label>
                    <input
                        type="text"
                        value={formData.choiceC}
                        onChange={(e) => handleInputChange('choiceC', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px',
                            marginTop: '5px',
                            border: '1px solid #ccc',
                            borderRadius: '4px'
                        }}
                        placeholder="Enter choice C"
                    />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label>
                        <input
                            type="radio"
                            name="correctAnswer"
                            checked={formData.correctAnswer === 4}
                            onChange={() => handleInputChange('correctAnswer', '4')}
                            style={{ marginRight: '8px' }}
                        />
                        Choice D:
                    </label>
                    <input
                        type="text"
                        value={formData.choiceD}
                        onChange={(e) => handleInputChange('choiceD', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px',
                            marginTop: '5px',
                            border: '1px solid #ccc',
                            borderRadius: '4px'
                        }}
                        placeholder="Enter choice D"
                    />
                </div>

                <div style={{
                    display: "flex",
                    justifyContent:"space-between"
                }}>
                    <button 
                        type="submit"
                        disabled={isSubmitting}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: isSubmitting ? '#6c757d' : '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: isSubmitting ? 'not-allowed' : 'pointer'
                        }}
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit'}
                    </button>
                    <button 
                        type="button"
                        style={{
                            padding: '10px 20px',
                            backgroundColor: '#fc1239ff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    )
}