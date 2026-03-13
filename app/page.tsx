'use client';
import { useState, useEffect } from 'react';
import Loading from '@/components/Loading';

export default function Home() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // 模拟加载过程，2秒后显示首页内容
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000); // 你可以调整这个时间

        return () => clearTimeout(timer); // 清理定时器
    }, []);

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="bg-primary text-bg-paper min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold">古建探秘</h1>
            <p className="mt-4">欢迎来到古建筑世界！</p>
        </div>
    );
}