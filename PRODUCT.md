# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 static site on GitHub Pages, deployed by GitHub Actions; custom domain timboyuen.com via Cloudflare DNS. Near-zero client JS; small islands allowed for the knowledge graph.

## Users

- **Clients** evaluating Timbo (and his startup work) for embedded, IoT, multimedia and computer-vision development or research.
- **Recruiters / hiring managers**, depending on the position he is pursuing.
- Secondary: academic peers in computer vision / SLAM / AI who follow what he reads and writes.

Situation: Timbo is in a working + startup phase, doing development and research. Visitors arrive from LinkedIn, email signatures or search, mostly on desktop, sometimes on phones.

## Product Purpose

Personal hub for Timbo Yuen across three domains, in priority order: **business, academic, philanthropy**, plus a personal side (hobbies, photos). Success: a client or recruiter understands within one screen what he builds, how deep his engineering is, and what he is researching, and can contact him.

## Positioning

An electronics engineer who works from silicon up: Qualcomm / Quectel cellular IoT platforms, C/C++ video/audio pipelines and codecs, GPU optimization, computer vision for AR/VR, now researching SLAM and spatial AI. The site proves this with his own evidence: a living record of research papers read and written, real code statistics from his repositories, and a career of shipped production code.

## Operating Context

- Maintains a local SLAM research corpus (~190 GB of PDFs from Nature, NeurIPS, CVPR, Tsinghua CV/AI publishing, plus metadata, reviews and transcripts) on a home Linux box; wants a regular digest of these publications.
- Code lives on GitHub (`timboyuen`), largely private repos.
- Edits content in data files and pushes; no CMS.

## Capabilities and Constraints

Sections: Home, Business (datasheet-style resume), Research (knowledge graph of papers read/submitted and books, plus a publications digest / tech radar), Code (GitHub stats), Personal (hobbies, photo gallery, Now/workbench), Philanthropy, Contact.

- Code stats: user approved showing **private repository names** with per-repo and total stats (languages, lines, contributors). Career total is a **self-reported estimate: ~250k lines of production C/C++/C#**, which must be labelled as an estimate.
- Knowledge graph must distinguish **read** vs **submitted/authored** works, and support arXiv, Nature, conference papers (CVPR, NeurIPS...) and books.
- Undecided: exact paper list (corpus not yet exported); philanthropy content; hobbies content; Qualcomm/Quectel/AIOServices titles and dates.

## Brand Commitments

Name: Timbo Yuen. Domain: timboyuen.com. Existing headshot `public/headshot.png`. Banner concept requested by the user: a network graph (nodes coloured by category, connected by thin edges), built from his actual reading/research record. User wants it "better than" thatrandomfrenchdude.com, with more technical news.

## Evidence on Hand

- Experience text for Blueprint Reality, TG Corps, International Royalties, Ericsson; SFU BASc Electronics Engineering; 5 SFU projects; languages (EN, Cantonese native; Mandarin working; Japanese elementary).
- LinkedIn activity: NexTech Week Tokyo 2026, Qualcomm Linux 2.0 / Dragonwing.
- Absent, do not fabricate: titles/dates at Qualcomm, Quectel, AIOServices; any published paper titles; testimonials; client names.

## Product Principles

1. Evidence over adjectives: every claim is backed by a record (paper, repo, role).
2. Living, not static: research digest and code stats update automatically.
3. Business first, but the academic depth is the differentiator.
4. Fast and readable on any device; the graph never blocks reading.

## Accessibility & Inclusion

WCAG AA contrast; graph has a text/list equivalent and respects reduced motion.
