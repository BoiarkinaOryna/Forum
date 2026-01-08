import styles from "./main.module.css"

export function Main(){
    return <main>
        <div className={styles.welcomingBlock}>
            <div>
                <h1>Вітаємо</h1>
                <h4>Час досілдити, як влаштований цей форум!</h4>
                <p className={styles.yellowText}>Ділися думками, враженнями та емоціями</p>
            </div>
        </div>
        <p className={styles.middlePageText}>Ви зможете створювати та редагувати власні пости та переглядати думки інших користувачів. Сподобався допис? Ставте вподобайку! Можете доповнити інформацію про себе у профілі. Шукайте нові знайомства чи відповіді на питання на цьому формумі, а ми зробимо усе можливе для Вашого найкращого досвіду~</p>
        <div className={styles.description}>
            <div className={styles.descriptionCard}>
                <div className={styles.descriptionHead}>
                    <p>Frontend</p>
                </div>
                <div className={styles.technologies}>
                    <ul>
                        <li>Figma - плфнування дизайн</li>
                        <li>іще</li>
                        <li>якісь</li>
                        <li>технології</li>
                    </ul>
                </div>
            </div>

            <div className={styles.descriptionCard}>
                <div className={styles.descriptionHead}>
                    <p>Backend</p>
                </div>
                <div className={styles.technologies}>
                    <ul>
                        <li>React - фреймворк для розробки вебсторінок мовою JavaScript</li>
                        <li>TypeScript - мова програмування, що дозволяє писати код JavaScript з використанням сталих типів</li>
                        <li>ще</li>
                        <li>допишемо</li>
                    </ul>
                </div>
            </div>
        </div>
    </main>
}