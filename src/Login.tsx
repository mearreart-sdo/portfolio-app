import { useState, type FormEvent } from "react";
import { passwordMatches, setAuthed } from "./auth";
import { asset } from "./asset";
import styles from "./Login.module.css";

type LoginProps = {
  onSuccess: () => void;
};

export function Login({ onSuccess }: LoginProps) {
  const [error, setError] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");
    setError(false);
    if (!(await passwordMatches(password))) {
      setError(true);
      return;
    }
    setAuthed();
    onSuccess();
  }

  return (
    <main className={styles.login}>
      <img className={styles.logo} src={asset("logo.png")} width={62} height={62} alt="" />
      <h1 className={styles.title}>Портфолио</h1>
      <p className={styles.lead}>Введите пароль, чтобы открыть материалы</p>
      <form className={styles.form} onSubmit={onSubmit} autoComplete="off">
        <label className={styles.label} htmlFor="password">
          Пароль
        </label>
        <input
          className={styles.input}
          id="password"
          name="password"
          type="password"
          autoFocus
          required
        />
        {error ? (
          <p className={styles.error} role="alert">
            Неверный пароль
          </p>
        ) : null}
        <button className={styles.submit} type="submit">
          Войти
        </button>
      </form>
    </main>
  );
}
