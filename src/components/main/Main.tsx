

export function Main(){
    return <main>
        <div id="welcomingBlock">
            <h1>Вітаємо</h1>
            <h4>Час досілдити, як влаштований цей форум!</h4>
            <p className="yellow-text">Ділися думками, враженнями та емоціями</p>
        </div>
        <p className="middle-page-text">Ви зможете створювати та редагувати власні пости та переглядати думки інших користувачів. Сподобався допис? Ставте вподобайку! Можете доповнити інформацію про себе у профілі. Шукайте нові знайомства чи відповіді на питання на цьому формумі, а ми зробимо усе можливе для Вашого найкращого досвіду~</p>
        <div id="description">
            <div className="description-card">
                <div className="description-head">
                    <p>Frontend</p>
                </div>
                <div className="technologies">
                    <li>
                        <ol>Figma - плфнування дизайн</ol>
                        <ol>іще</ol>
                        <ol>якісь</ol>
                        <ol>технології</ol>
                    </li>
                </div>
            </div>

            <div className="description-card">
                <div className="description-head">
                    <p>Backend</p>
                </div>
                <div className="technologies">
                    <li>
                        <ol>React - фреймворк для розробки вебсторінок мовою JavaScript</ol>
                        <ol>TypeScript - мова програмування, що дозволяє писати код JavaScript з використанням сталих типів</ol>
                        <ol>ще</ol>
                        <ol>допишемо</ol>
                    </li>
                </div>
            </div>
        </div>
    </main>
}