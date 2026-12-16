import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// Only the addition quiz is in the tool list, so the three pages link each other here.
const QUIZZES = [
    { path: '/simple-addition', label: '덧셈 퀴즈' },
    { path: '/simple-subtraction', label: '뺄셈 퀴즈' },
    { path: '/simple-multiplication', label: '곱셈 퀴즈' }
];

const ArithmeticQuizLinks = () => {
    const { pathname } = useLocation();

    return (
        <nav aria-label="연산 퀴즈" className="mt-8 flex flex-wrap justify-center gap-3">
            {QUIZZES.filter((quiz) => quiz.path !== pathname).map((quiz) => (
                <Link
                    key={quiz.path}
                    to={quiz.path}
                    className="px-5 py-3 rounded-2xl border border-border bg-card text-foreground font-bold hover:border-primary transition-colors"
                >
                    {quiz.label} 풀기
                </Link>
            ))}
        </nav>
    );
};

export default ArithmeticQuizLinks;
