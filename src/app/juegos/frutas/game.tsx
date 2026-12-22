"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLanguage } from "@/components/providers/language-provider";
import { useTranslation } from "@/lib/i18n";

const AUDIO_URLS = {
  c1: "/audios/corta1.MP3",
  c2: "/audios/corta2.MP3",
  c3: "/audios/corta3.MP3",
};

interface Fruit {
  id: string;
  type: "anana" | "manzana" | "naranja";
  x: number;
  y: number;
  speed: number;
  width: number;
  height: number;
  popped: boolean;
  color: string;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

export function FrutasGame() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);
  const [fruits, setFruits] = useState<Fruit[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);

  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});
  const rafRef = useRef<number>(0);

  useEffect(() => {
    audioRefs.current.c1 = new Audio(AUDIO_URLS.c1);
    audioRefs.current.c2 = new Audio(AUDIO_URLS.c2);
    audioRefs.current.c3 = new Audio(AUDIO_URLS.c3);
  }, []);

  const playSound = useCallback((key: "c1" | "c2" | "c3") => {
    const audio = audioRefs.current[key];
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  }, []);

  const spawnFruit = useCallback((): Fruit => {
    const type = Math.floor(Math.random() * 3) as 0 | 1 | 2;
    const types = ["anana", "manzana", "naranja"] as const;
    const selected = types[type];
    const windowWidth = window.innerWidth;
    const x = Math.floor(Math.random() * windowWidth);

    let width: number;
    let height: number;
    let speed: number;
    let color: string;

    if (selected === "anana") {
      width = 190;
      height = 290;
      speed = 2;
      color = "rgb(255, 187, 39)";
    } else if (selected === "manzana") {
      width = 100;
      height = 100;
      speed = 1;
      color = "red";
    } else {
      width = 100;
      height = 100;
      speed = 1;
      color = "rgb(255, 136, 0)";
    }

    return {
      id: crypto.randomUUID(),
      type: selected,
      x,
      y: -200,
      speed,
      width,
      height,
      popped: false,
      color,
    };
  }, []);

  const startGame = useCallback(() => {
    setScore(0);
    setGameOver(false);
    setStarted(true);
    setFruits([spawnFruit(), spawnFruit(), spawnFruit()]);
  }, [spawnFruit]);

  const popFruit = useCallback((id: string) => {
    setFruits((prev) =>
      prev.map((fruit) =>
        fruit.id === id ? { ...fruit, popped: true } : fruit
      )
    );
    setScore((current) => current + 1);
  }, []);

  const handleClick = useCallback(
    (id: string, type: string) => {
      if (gameOver) return;
      const soundMap: Record<string, "c1" | "c2" | "c3"> = {
        anana: "c3",
        manzana: "c1",
        naranja: "c2",
      };
      playSound(soundMap[type]);
      popFruit(id);
    },
    [gameOver, playSound, popFruit]
  );

  useEffect(() => {
    if (!started || gameOver) return;

    const groundY = 1126;

    const loop = () => {
      setFruits((prev) => {
        let hitGround = false;
        const next = prev.map((fruit) => {
          if (fruit.popped) return fruit;
          const newY = fruit.y + fruit.speed;
          if (newY > groundY) hitGround = true;
          return { ...fruit, y: newY };
        });

        if (hitGround) setGameOver(true);
        return next;
      });

      setParticles((prev) =>
        prev
          .map((particle) => ({
            ...particle,
            x: particle.x + particle.vx,
            y: particle.y + particle.vy,
            life: particle.life - 1,
          }))
          .filter((particle) => particle.life > 0)
      );

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [started, gameOver]);

  useEffect(() => {
    if (!started || gameOver) return;

    const handleMouseMove = (event: MouseEvent) => {
      setParticles((prev) =>
        [
          ...prev,
          {
            id: Date.now() + Math.random(),
            x: event.clientX,
            y: event.clientY - 10,
            vx: (Math.random() < 0.5 ? -1 : 1) * Math.random() * 300,
            vy: (Math.random() < 0.5 ? -1 : 1) * Math.random() * 300,
            life: 100,
          },
        ].slice(-50)
      );
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [started, gameOver]);

  const handleReset = () => {
    setGameOver(false);
    startGame();
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-sky-200 font-sans">
      {!started && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-sky-200 px-4 text-center">
          <h1 className="mb-2 text-4xl font-bold text-blue-900 sm:text-6xl">
            {t("frutas.startTitle")}
          </h1>
          <p className="font-mono text-lg text-blue-800/80 sm:text-xl">
            {t("frutas.credit")}
          </p>
          <button
            type="button"
            onClick={startGame}
            className="mt-12 rounded-lg bg-blue-600 px-8 py-4 font-bold text-white shadow-lg transition-colors hover:bg-blue-700"
          >
            {t("frutas.startButton")}
          </button>
        </div>
      )}

      {gameOver && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="flex h-64 w-64 items-center justify-center rounded-2xl border-4 border-white bg-green-400 shadow-2xl">
            <button
              type="button"
              onClick={handleReset}
              aria-label={t("frutas.playAgain")}
              className="cursor-pointer text-6xl font-bold text-white transition-transform hover:scale-110"
            >
              ⟲
            </button>
          </div>
          <p className="mt-4 text-xl text-white">{t("frutas.gameOver")}</p>
          <p className="text-green-200">
            {t("frutas.score")}: {score}
          </p>
        </div>
      )}

      <div className="relative h-screen w-full overflow-hidden">
        <div
          id="li"
          className="absolute left-0 top-[900px] h-[10px] w-full bg-blue-600"
        />
        <div
          id="ver"
          className="absolute bottom-0 right-0 font-mono text-xs text-blue-900/50"
        >
          {t("frutas.credit")}
        </div>

        <div className="absolute left-4 top-4 z-10 flex flex-col gap-1">
          <div className="font-mono text-4xl font-bold text-blue-900">
            {score}
          </div>
        </div>

        {fruits.map((fruit) => {
          const stemLeft = fruit.type === "manzana" ? 10 : 40;
          return (
            <button
              key={fruit.id}
              type="button"
              aria-label={fruit.type}
              className="absolute cursor-pointer"
              style={{
                left: fruit.x,
                top: fruit.y,
                width: fruit.width,
                height: fruit.height,
              }}
              onClick={() => handleClick(fruit.id, fruit.type)}
            >
              {!fruit.popped && (
                <span
                  className="relative block h-full w-full overflow-hidden"
                  style={{
                    borderRadius: fruit.type === "anana" ? "10px" : "50%",
                  }}
                >
                  <span
                    className="absolute inset-0 block"
                    style={{
                      background: fruit.color,
                      transform: fruit.popped
                        ? `rotate(${
                            fruit.type === "anana"
                              ? "290deg"
                              : fruit.type === "manzana"
                                ? "10deg"
                                : "18deg"
                          })`
                        : "rotate(0deg)",
                      transition: "transform 0.1s",
                    }}
                  >
                    {fruit.type === "anana" && (
                      <span className="absolute left-[70px] top-0 block h-[100px] w-[50px] bg-green-500" />
                    )}
                    {(fruit.type === "manzana" || fruit.type === "naranja") && (
                      <span
                        className="absolute top-[-40px] block h-[40px] w-[20px] bg-green-500"
                        style={{ left: stemLeft }}
                      />
                    )}
                  </span>
                </span>
              )}
            </button>
          );
        })}

        {particles.map((particle) => (
          <span
            key={particle.id}
            className="pointer-events-none absolute block"
            style={{
              left: particle.x,
              top: particle.y,
              width: 10,
              height: 10,
              background: "rgb(158, 158, 158)",
              borderRadius: "50%",
              opacity: particle.life / 100,
              transform: `scale(${0.25 + (particle.life / 100) * 0.75})`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
