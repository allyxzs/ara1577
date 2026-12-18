<p align="center"><img src="assets/demo.gif" alt="ARA 1577 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1577 logo" width="120"></p>

# ARA 1577 — Sign Language Rights Guide

**Dos manos, una conversación — planifica el intérprete antes de la cita.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1577/actions/workflows/ci.yml/badge.svg)

> ⚖️ Solo información general y planificación — no es asesoramiento legal. Las reglas varían según el lugar y cambian con el tiempo; verifica con organismos oficiales y busca un abogado calificado o la defensoría pública para tu caso.

## Qué hace

Planifica la interpretación en lengua de señas para una cita judicial, de salud, escolar, laboral o de servicio público: cuántos intérpretes pide la duración, pausas, días para reservar, urgencia y una lista de preparación.

- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demostración determinista sin conexión, gráfico SVG del propio código
- Solo biblioteca estándar, cero dependencias, escucha solo en 127.0.0.1

## Interfaz

![ARA 1577](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

TypeScript, standard library only.

```bash
./bin/ara1577 demo
./bin/ara1577 plan exemplo/appointment.json
./bin/ara1577 grafico > assets/grafico.svg
./bin/ara1577 serve   # http://127.0.0.1:15770
make check
```

## Demostración determinista (datos ficticios, fecha de referencia 2026-12-18)

```text
ARA 1577 — Sign Language Rights Guide (demo, 2026-12-18)
court appointment on 2027-01-15: 28 days left, booking status plan
interpreters needed 2 · rest breaks 2 · participants 12
```

## Entrada de ejemplo

[`exemplo/appointment.json`](exemplo/appointment.json) — fictional, fixed data, fully offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1577","porta":15770}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/plan` | main analysis (JSON body like the example) |

## Pruebas

```bash
make check
```

## Privacidad

Todo corre en tu máquina. Sin red externa, sin CDN, sin telemetría, sin cuenta. Tu entrada nunca sale de 127.0.0.1.

## Límites honestos

Las estimaciones y listas son ayudas de planificación basadas solo en los números que escribes; no leen contratos, recibos ni registros oficiales y no pueden confirmar lo que decidirá una empresa, un tribunal o un organismo. Solo información general y planificación — no es asesoramiento legal. Las reglas varían según el lugar y cambian con el tiempo; verifica con organismos oficiales y busca un abogado calificado o la defensoría pública para tu caso.

MIT — Copyright (c) 2026 allyxzs
