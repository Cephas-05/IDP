import React, { useState } from 'react';
import '../styles/BookDemo.scss';

const BookDemo = ({ onBack }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');

    // Generate time slots from 9 AM to 9 PM (21:00)
    const timeSlots = [];
    for (let i = 9; i <= 21; i++) {
        const hour = i > 12 ? i - 12 : i;
        const ampm = i >= 12 ? 'PM' : 'AM';
        timeSlots.push(`${hour}:00 ${ampm}`);
        if (i !== 21) timeSlots.push(`${hour}:30 ${ampm}`);
    }

    const getDaysInMonth = (year, month) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (year, month) => {
        return new Date(year, month, 1).getDay();
    };

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleDateClick = (day) => {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        const dayOfWeek = date.getDay();
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (date < today) return; // Past dates
        if (dayOfWeek === 0 || dayOfWeek === 6) return; // Weekends

        setSelectedDate(date);
        setError('');
        setSelectedTime(''); // Reset time when date changes
    };

    const renderCalendar = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const firstDay = getFirstDayOfMonth(year, month);
        const days = [];

        // Empty slots for previous month
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
        }

        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const dayOfWeek = date.getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const isPast = date < today;
            const isSelected = selectedDate &&
                date.getDate() === selectedDate.getDate() &&
                date.getMonth() === selectedDate.getMonth() &&
                date.getFullYear() === selectedDate.getFullYear();

            days.push(
                <div
                    key={day}
                    className={`calendar-day ${isWeekend || isPast ? 'disabled' : ''} ${isSelected ? 'selected' : ''}`}
                    onClick={() => !isWeekend && !isPast && handleDateClick(day)}
                >
                    {day}
                </div>
            );
        }

        return days;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedDate || !selectedTime) {
            setError('Please select both a date and a time.');
            return;
        }
        setIsSubmitted(true);
    };

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    return (
        <div className="book-demo-container">
            <button className="back-btn" onClick={onBack}>← Return to Home</button>

            <div className="demo-card">
                {!isSubmitted ? (
                    <>
                        <h2>Schedule a Call</h2>
                        <p className="subtitle">Select a time for a product demo.</p>

                        <form onSubmit={handleSubmit}>
                            <div className="calendar-container">
                                <div className="calendar-header">
                                    <button type="button" onClick={handlePrevMonth}>&lt;</button>
                                    <span>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
                                    <button type="button" onClick={handleNextMonth}>&gt;</button>
                                </div>
                                <div className="calendar-weekdays">
                                    <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
                                </div>
                                <div className="calendar-grid">
                                    {renderCalendar()}
                                </div>
                            </div>

                            {selectedDate && (
                                <div className="time-slots-container">
                                    <label>Select Time (9 AM - 9 PM)</label>
                                    <div className="time-grid">
                                        {timeSlots.map((time) => (
                                            <button
                                                key={time}
                                                type="button"
                                                className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                                                onClick={() => setSelectedTime(time)}
                                            >
                                                {time}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {error && <p className="error-msg">{error}</p>}

                            <button
                                type="submit"
                                className="confirm-btn"
                                disabled={!selectedDate || !selectedTime}
                            >
                                Confirm Booking
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="success-message">
                        <div className="check-icon">✓</div>
                        <h3>Booking Confirmed!</h3>
                        <p>We have scheduled your demo for:</p>
                        <p className="confirmed-time">{selectedDate.toDateString()} at {selectedTime}</p>
                        <button className="home-btn" onClick={onBack}>Return to Home</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookDemo;
