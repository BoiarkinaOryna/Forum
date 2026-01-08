import styles from "./header.module.css"

export function Header(){
    return <header>
        <div className={styles.logo}></div>
        <div className={styles.links}>
            <p>Головна</p>
            <p className={styles.yellow}>Пости</p>
            <div className={styles.btn}></div>
            <div className={styles.btn}></div>
            <div className={styles.btn}></div>
        </div>
    </header>
}