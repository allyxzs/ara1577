<p align="center"><img src="assets/demo.gif" alt="ARA 1577 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1577 logo" width="120"></p>

# ARA 1577 — Sign Language Rights Guide

**Duas mãos, uma conversa — planeje o intérprete antes do compromisso.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1577/actions/workflows/ci.yml/badge.svg)

> ⚖️ Informação geral e planejamento apenas — não é aconselhamento jurídico. As regras variam por local e mudam com o tempo; verifique junto a órgãos oficiais e procure um advogado qualificado ou a defensoria pública para o seu caso.

## O que faz

Planeja a interpretação em língua de sinais para um compromisso judicial, de saúde, escolar, de trabalho ou serviço público: quantos intérpretes a duração pede, pausas, dias restantes para agendar, urgência e uma lista de preparação.

- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demonstração determinística offline, gráfico SVG do próprio código
- Só biblioteca padrão, zero dependências, escuta só em 127.0.0.1

## Interface

![ARA 1577](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

TypeScript, standard library only.

```bash
./bin/ara1577 demo
./bin/ara1577 plan exemplo/appointment.json
./bin/ara1577 grafico > assets/grafico.svg
./bin/ara1577 serve   # http://127.0.0.1:15770
make check
```

## Demonstração determinística (dados fictícios, data de referência 2026-12-18)

```text
ARA 1577 — Sign Language Rights Guide (demo, 2026-12-18)
court appointment on 2027-01-15: 28 days left, booking status plan
interpreters needed 2 · rest breaks 2 · participants 12
```

## Entrada de exemplo

[`exemplo/appointment.json`](exemplo/appointment.json) — fictional, fixed data, fully offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1577","porta":15770}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/plan` | main analysis (JSON body like the example) |

## Testes

```bash
make check
```

## Privacidade

Tudo roda na sua máquina. Sem rede externa, sem CDN, sem telemetria, sem conta. Sua entrada nunca sai de 127.0.0.1.

## Limites honestos

Estimativas e listas são ajudas de planejamento baseadas só nos números que você digita; não leem contratos, recibos ou registros oficiais e não podem confirmar o que uma empresa, tribunal ou órgão decidirá. Informação geral e planejamento apenas — não é aconselhamento jurídico. As regras variam por local e mudam com o tempo; verifique junto a órgãos oficiais e procure um advogado qualificado ou a defensoria pública para o seu caso.

MIT — Copyright (c) 2026 allyxzs
