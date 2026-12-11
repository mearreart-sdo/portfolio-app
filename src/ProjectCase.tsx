import type { RefObject } from "react";
import { ProjectBlock, ProjectHead, ProjectQuote, ProjectShot } from "portfolio-kit";
import { asset } from "./asset";

const projectTags = ["managment", "UX/UI", "product design", "web"];

export function ProjectCase({ slotRef }: { slotRef: RefObject<HTMLDivElement | null> }) {
  return (
    <>
      <div className="project-arrive-head">
        <ProjectHead
          title="Sfera"
          lead={
            <>
              Платформа для
              <br />
              разработки ИТ-продуктов
            </>
          }
          href="https://sferaplatform.ru"
          url="sferaplatform.ru"
          tags={projectTags}
        />
      </div>
      <div className="project-hero-slot" data-project="hero" data-slot-project ref={slotRef} aria-hidden="true" />
      <ProjectBlock label="О проекте">
        <p>
          Экосистема для производства ИТ-продуктов с единым пользовательским опытом. Стала актуальна
          как замена ушедшим с рынка Jira, Confluence, Bitbucket, GitLab, Jenkins и TeamCity, где все
          возможности собраны под одной крышей.
        </p>
      </ProjectBlock>
      <ProjectBlock label="Результат">
        <p>Внедрена в работу Т1, ВТБ, Почта Банк, Почта России, Росгосстрах и VK Tech.</p>
        <p>Дизайн-система закрывает 92% потребностей продуктов.</p>
        <p>Квартальный рост UMUX и CSAT + ~10%.</p>
      </ProjectBlock>
      <figure className="project-shot" data-project="shot">
        <video src={asset("Sf_main_2.mp4")} width={2784} height={1982} autoPlay muted loop playsInline />
      </figure>
      <ProjectBlock label="Как работает">
        <p>
          Сфера спроектирована как единый продукт. Ставить задачи, смотреть базы знаний, работать с
          кодом и тестировать решение можно без неожиданных сюрпризов. Навигация между продуктами
          синхронизирована, а работа с данными вынесена как можно ближе, чтобы не блуждать и не
          гадать.
        </p>
      </ProjectBlock>
      <ProjectShot src={asset("sfera/modes.png")} />
      <ProjectBlock label="Дизайн">
        <p>В дизайне важной была подача информации по трём критериям.</p>
        <p>
          Вместимость — баланс между красотой и «чтобы влезло всё». Контраст — контент остаётся
          читаемым при изменении масштаба страницы: 70% пользователей зумят экран из-за небольших
          мониторов, чтобы видеть больше контента. Эмоциональность — при длительной работе среда
          выглядит дружелюбной и не агрессивной, эмоциональная нагрузка ниже.
        </p>
      </ProjectBlock>
      <ProjectShot src={asset("sfera/product.png")} />
      <ProjectShot src={asset("sfera/tasks.png")} />
      <ProjectQuote
        text="Важно сохранять ощущение дружелюбной и эмоциональной среды. Это позволяет дольше сохранять концентрацию при работе и допускать меньше ошибок."
        tags={["иконографика", "иллюстрация", "эмоциональная среда"]}
      />
      <ProjectShot src={asset("sfera/icons.png")} />
      <ProjectShot src={asset("sfera/emotion.png")} />
      <ProjectBlock label="Дизайн-функция">
        <p>
          Контроль качества: ввели и настроили процессы дизайн-ревью, синхронизации и развитие
          дизайнеров продуктов.
        </p>
        <p>
          Развитие платфоромы: с продуктами зафиксировали capacity дизайнеров на паттерны — объём
          выполняемой работы вырос в среднем на 10% за спринт, выросла и осведомлённость о паттернах.
        </p>
      </ProjectBlock>
      <ProjectShot src={asset("sfera/patterns-structure.png")} />
      <section className="project-copy" data-project="block">
        <div>
          <p>
            Исследования: 70% делают дизайнеры, исследователи валидируют, так как ресурс ограничен.
          </p>
          <p>
            Выстроили процесс мониторинга общим уровнем удовлетворенности по метрикам UMUX и CSAT. За
            счет чего стали отслеживать регулярный ежеквартальный рост и понимание тех проблем, который
            стоит решать впервую очередь для развития продукта.
          </p>
        </div>
      </section>
    </>
  );
}
