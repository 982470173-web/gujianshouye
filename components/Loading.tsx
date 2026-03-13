import React from 'react';
import styles from './Loading.module.css';

const Loading = () => {
    return (
        <div className={styles.fullscreen}>
            <div className={styles.container}>
                <div className={styles.piece}></div>
                <div className={styles.piece}></div>
                <div className={styles.piece}></div>
            </div>
        </div>
    );
};

export default Loading;