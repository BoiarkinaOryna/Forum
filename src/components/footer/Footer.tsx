import styles from "./footer.module.css"

export function Footer(){
    return <footer>
        <p className={styles.footerTopText}>Сподобався сайт? Відвідайте мої соціальні межері:</p>
        <div className={styles.icons}>
            <div className={styles.icon}></div>
            <div className={styles.icon}></div>
        </div>
        <p className={styles.footerBottomText}>Створено “на замовлення” академії World It<br/>Сподіваюсь, цей проєкт колись побачить своє завершення</p>
    </footer>
}