# Fazila Sayyed — AWS Cloud Engineer Portfolio

Personal portfolio website for **Fazila Sayyed**, AWS Cloud Engineer, built with zero-build vanilla HTML, CSS, and JavaScript.

## Features
- **4 Switchable Themes** (`AWS Obsidian`, `Cloud Daylight`, `IaC Aurora`, `Ops Terminal`) with navbar dropdown selector, footer swatches, `localStorage` persistence, and keyboard shortcut **`T`**.
- **Interactive Cloud Terminal** (`fazila@aws-cloud:~$`) supporting `whoami`, `aws`, `skills`, `projects`, `certs`, `experience`, `education`, `contact`, `theme [name]`, and `help`.
- **Filterable Experience Timeline** for Maxora IT Technology across AWS Core, IaC & Containers, CI/CD & Git, and Linux & Ops.
- **Searchable Skills Explorer** covering 8 AWS core domains plus Containers & DevOps tooling.
- **Interactive AWS Architecture Diagrams** for both featured projects (Automated CI/CD Pipeline and Highly Available 3-Tier CloudFormation Architecture).
- **Verified Certifications Hub** with direct verification buttons, copy-link actions, badge details modal, and live certificate preview.
  - [Agentic AI Certified Foundations Associate (Oracle University)](https://catalog-education.oracle.com/pls/certview/sharebadge?id=D49D3A4EC4A605CDBC087B999392025480D0B031CDEBF98162F6B1A03E431681)
  - [Oracle SQL (Advanced) (HackerRank)](https://www.hackerrank.com/certificates/iframe/e1d29a3ba11d)
- **Direct Resume Download** linked to `AWS_Cloud_Engineer_Resume.pdf`.
- **Responsive & Accessible** across mobile, tablet, and desktop with reduced-motion and print support.

## Project Structure
```text
.
├── index.html
├── styles.css
├── script.js
├── AWS_Cloud_Engineer_Resume.pdf
└── README.md
```

## Run Locally or Deploy
- **Local:** Open `index.html` directly in any browser.
- **GitHub Pages:** Go to **Settings → Pages**, choose branch **`main`** and folder **`/ (root)`**, then save.
- **AWS Hosting:** Upload these static files to an **S3** bucket behind **CloudFront**.
