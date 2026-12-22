---
title: Security
description: How to report a vulnerability in any LSF product.
hero:
  eyebrow: Policies
  title: Security
  sub: How to report a vulnerability in any LSF product, and what happens next.
sections:
  - id: report
    eyebrow: Report a vulnerability
    title: Tell us privately
    intro: 'Email the security team, or use GitHub’s private vulnerability reporting on the product’s repository. Please don’t open a public issue. Please include:'
    layout: list
    items:
      - title: The product and version
      - title: Steps to reproduce the issue
      - title: The impact you expect
      - title: How we can reach you
    links:
      - label: security@opensource.lk
        href: mailto:security@opensource.lk
  - id: what-happens-next
    title: What happens next
    layout: steps
    items:
      - title: Acknowledge
        text: We aim to reply within 48 hours.
      - title: Assess
        text: We confirm the issue, agree its severity with you and plan a fix.
      - title: Fix
        text: We prepare the fix privately and test it.
      - title: Disclose
        text: We release the fix, publish an advisory and credit you if you agree.
  - id: self-hosted
    title: Self-hosted deployments
    paragraphs:
      - Each government runs its own installation. To report a problem in a live service, contact the institution that runs it.
      - See which release of each product is current before you report or upgrade.
    links:
      - label: Releases and support
        href: /releases/
  - id: policies
    title: Product security policies
    links:
      - label: OpenNDX
        href: https://github.com/OpenNDX/openndx-core/blob/main/SECURITY.md
      - label: OpenGovMail
        href: https://github.com/OpenGovMail/OpenGovMail/blob/main/SECURITY.md
      - label: OpenNSW
        href: https://github.com/OpenNSW/core/blob/main/SECURITY.md
---
