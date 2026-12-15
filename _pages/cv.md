---
layout: profile
section: cv
title: "Curriculum Vitae"
description: "Academic appointments, education, awards, teaching and service of Zixin Wang (王子鑫), Research Assistant Professor at HKUST."
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

## Academic appointments

### The Hong Kong University of Science and Technology

Department of Electronic and Computer Engineering

- **Research Assistant Professor**, Aug. 2025 – present
- **Postdoctoral Fellow**, Mar. 2024 – Aug. 2025, with Prof. [Khaled B. Letaief](https://facultyprofiles.hkust.edu.hk/profiles.php?profile=khaled-ben-letaief-eekhaled)

## Education

### University of Chinese Academy of Sciences

Ph.D. in Information and Communication, Sept. 2018 – Jan. 2024. I conducted my doctoral research at ShanghaiTech University and the Shanghai Institute of Microsystem and Information Technology, Chinese Academy of Sciences, under the supervision of Prof. [Yong Zhou](https://faculty.sist.shanghaitech.edu.cn/faculty/zhouyong/) and Prof. [Yuanming Shi](https://sist.shanghaitech.edu.cn/shiym_en/main.htm).

### University of Oulu

Visiting Doctoral Researcher, Centre for Wireless Communications, Nov. 2022 – Oct. 2023, with Prof. [Mehdi Bennis](https://sites.google.com/view/dr-mehdi-bennis/home).

### Wuhan University of Technology

B.Sc. in Information and Computing Science, Sept. 2014 – June 2018.

## Honors and awards

- **IEEE GLOBECOM 2026 Best Paper Award** for [GSBF: Gaussian Splatting for Environment-Aware Beamforming](/publications/#gsbf), Macau, Dec. 2026.
- China Scholarship Council Scholarship, 2022.

## Teaching

- **Instructor**, ELEC 5360, Principles of Digital Communications, HKUST, Fall 2025 and Fall 2026.
- **Teaching Assistant**, Convex Optimization, ShanghaiTech University, 2020.
- **Teaching Assistant**, Signal Detection and Estimation, ShanghaiTech University, 2019.

## Talks

{% for post in site.talks reversed %}
- [{{ post.title }}]({{ post.url }}.html), {{ post.venue }}, {{ post.date | date: "%B %Y" }}.
{% endfor %}

## Academic service

- Editor, *IEEE Transactions on Wireless Communications*, 2026 – present.
- Organizing committee member, IEEE Hong Kong 6G Wireless Summit, 2025 and 2026.
- Technical program committee member, IEEE CloudCom and IEEE WCNC, 2025–2026.
- Reviewer for IEEE Communications Magazine, TMC, TWC, TCOM, JSAC, ICC, and GLOBECOM.
- Academic assistant, School of Information Science and Technology, ShanghaiTech University, 2018–2020. I helped organize more than 60 seminars.

[View publications](/publications/) · [LinkedIn](https://www.linkedin.com/in/{{ site.author.linkedin }}/) · [Email](mailto:{{ site.author.email }})
