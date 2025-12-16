import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <img src="/Group.png" alt="" />
        </div>
        <nav>
          <a href="#">Главная</a>
          <a href="#">О клубе</a>
          <a href="#">Турниры</a>
          <a href="#">Услуги</a>
          <a href="#">Детский теннис</a>
          <a href="#">Галерея</a>
          <a href="#">Цены</a>
          <a href="#">Контакты</a>
        </nav>
        <div className="icons">
          <i className="fab fa-youtube"></i>
          <i className="fab fa-vk"></i>
        </div>
      </header>

      <section className="sect1">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="club-name">
            Петербургский
            <br />
            теннисный клуб
            <br />
            имени М.А. Пасечникова
          </h1>
          <div className="video-button">
            <div className="play-icon">
              <i className="fas fa-play"></i>
            </div>
            <span>Посмотрите видео о нашем клубе</span>
          </div>
        </div>
      </section>

      <section className="cards">
        <div className="card">
          <div className="card-top">
            <span className="card-title">Услуги</span>
            <i className="fas fa-external-link-alt card-link"></i>
          </div>
          <div className="card-text">Аренда корта</div>
        </div>
        <div className="card">
          <div className="card-top">
            <span className="card-title">Услуги</span>
            <i className="fas fa-external-link-alt card-link"></i>
          </div>
          <div className="card-text">Детский теннис</div>
        </div>
        <div className="card">
          <div className="card-top">
            <span className="card-title">Услуги</span>
            <i className="fas fa-external-link-alt card-link"></i>
          </div>
          <div className="card-text">Сборы команд</div>
        </div>
        <div className="card">
          <div className="card-top">
            <span className="card-title">Турниры</span>
            <i className="fas fa-external-link-alt card-link"></i>
          </div>
          <div className="card-text">Расписание</div>
        </div>
      </section>

      <section className="court-types">
        <div className="court-card">
          <img src="/1.png" alt="Летние корты" />
          <div className="court-text">5 летних грунтовых кортов</div>
        </div>
        <div className="court-card">
          <img src="/2.png" alt="Искусственная трава" />
          <div className="court-text">
            Зал с покрытием 'Искусственная трава'
          </div>
        </div>
        <div className="court-card">
          <img src="/3.png" alt="Хард" />
          <div className="court-text">Зал с покрытием 'Хард'</div>
        </div>
      </section>

      <section className="sports-club">
        <div className="sports-club-content">
          <div className="sports-club-image">
            <img src="/4.png" alt="Спортивный клуб" />
          </div>
          <div className="sports-club-text">
            <h2>Спортивный клуб</h2>
            <p>
              Imperdiet lorem ipsum, pulvinar aliquet sit ultricies in sit
              turpis. Ultricies erat pretium risus quam tincidunt non viverra
              porttitor. Sollicitudin enim nunc in nisi donec vel. Blandit
              mauris vitae amet aliquet ultrices mauris pellentesque. Non ipsum
              commodo, sit mi sit netus aenean nisl. Donec sit pellentesque
              enim, vestibulum. Condimentum hac adipiscing purus in augue nisi.
              Convallis ut nisi.
            </p>
            <h3>Ornare orci ut dictum nulla fames. </h3>
            <ul>
              <li>
                Euismod diam, vel venenatis bibendum sodales sem hendrerit
                vulputate sagittis.{" "}
              </li>
              <li>
                Nisl senectus sed malesuada donec. Interdum malesuada bibendum
                imperdiet elementum auctor vitae in.{" "}
              </li>
              <li>
                Quam purus ornare dictum pharetra. Sed viverra tellus
                sollicitudin urna, sagittis.{" "}
              </li>
              <li>
                Scelerisque urna senectus commodo, nam. Donec nibh tempus
                imperdiet nisi, tincidunt mus egestas nisl nullam.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="coaching-staff">
        <div className="staff-header">
          <h2>Тренерский состав</h2>
          <div className="staff-nav">
            <button className="nav-btn">←</button>
            <button className="nav-btn">→</button>
          </div>
        </div>
        <div className="staff-grid">
          <div className="staff-card">
            <img src="/5.png" alt="Тренер" />
            <div className="staff-name">Pulvinar aliquam</div>
            <div className="staff-desc">
              Arcu elit massa amet turpis vel consequat pellentesque sit.{" "}
            </div>
          </div>
          <div className="staff-card">
            <img src="/6.png" alt="Тренер" />
            <div className="staff-name">Pretium odio</div>
            <div className="staff-desc">
              Bibendum aliquam volutpat nisl a duis in nisi. In sed commodo
              lorem morbi quis.
            </div>
          </div>
          <div className="staff-card">
            <img src="/7.png" alt="Тренер" />
            <div className="staff-name">Aliquet consectetur</div>
            <div className="staff-desc">
              Id sapien sed nibh fermentum massa posuere ipsum. Diam in.
            </div>
          </div>
          <div className="staff-card">
            <img src="/8.png" alt="Тренер" />
            <div className="staff-name">Blandit augue</div>
            <div className="staff-desc">
              Scelerisque accumsan pretium justo, vitae elit. Dolor semper morbi
              sit auctor vel diam eros.
            </div>
          </div>
          <div className="staff-card">
            <img src="/9.png" alt="Тренер" />
            <div className="staff-name">Lorem lacus</div>
            <div className="staff-desc">
              Adipiscing amet, viverra dignissim egestas. Sed nibh egestas
              venenatis faucibus.
            </div>
          </div>
          <div className="staff-card">
            <img src="/10.png" alt="Тренер" />
            <div className="staff-name">Sed erat</div>
            <div className="staff-desc">
              Quis ullamcorper pretium lacus risus tellus dolor etiam.
            </div>
          </div>
        </div>
      </section>

      <section className="prices-services">
        <div className="prices-column">
          <h2>Цены и абонементы</h2>
          <div className="price-button">
            <span>Зимний сезон 2021-2022</span>
            <i className="fas fa-chevron-left"></i>
          </div>
          <div className="price-button">
            <span>Абонементы</span>
            <i className="fas fa-chevron-left"></i>
          </div>
          <div className="price-button">
            <span>Скидки</span>
            <i className="fas fa-chevron-left"></i>
          </div>
          <div className="price-button">
            <span>Дополнительные услуги</span>
            <i className="fas fa-chevron-left"></i>
          </div>
        </div>
        <div className="services-column">
          <div className="services-header">
            <h2>Услуги</h2>
            <div className="services-nav">
              <button className="nav-btn">←</button>
              <button className="nav-btn">→</button>
            </div>
          </div>
          <div className="service-card">
            <img src="/11.png" alt="Кафе" />
            <div className="service-text">Уютное кафе</div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-left">
          <p>2022 © Все права защищены.</p>
        </div>
        <div className="footer-center">
          <a href="#">Главная</a>
          <a href="#">О клубе</a>
          <a href="#">Турниры</a>
          <a href="#">Услуги</a>
          <a href="#">Детский теннис</a>
          <a href="#">Галерея</a>
          <a href="#">Цены</a>
          <a href="#">Контакты</a>
        </div>
        <div className="footer-right">
          <i className="fab fa-youtube"></i>
          <i className="fab fa-vk"></i>
          <i className="fab fa-telegram"></i>
        </div>
      </footer>
    </div>
  );
}

export default App;
