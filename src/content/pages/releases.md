---
title: Releases and Support
description: The current version of each LSF product, where to get it, and where to get help.
hero:
  eyebrow: Products
  title: Releases and Support
  sub: The current version of each product, where to get it, and where to get help.
sections:
  - id: current
    eyebrow: Current releases
    title: Pick a product
    block: releases
  - id: quickstart
    eyebrow: Quickstart
    title: Just want it running?
    intro: Try a product on your own machine before you plan a deployment.
    items:
      - title: 'OpenNDX: the Farajaland demo'
        text: A fictional country’s registries and passport app, wired through OpenNDX.
        href: https://github.com/OpenNDX/openndx-farajaland
      - title: OpenGovMail quickstart
        text: A working install on a single-node k3s cluster.
        href: https://opengovmail.github.io/OpenGovMail/docs/quickstart
    links:
      - label: 'OpenNSW: get started'
        href: /products/opennsw/get-started/
      - label: 'OpenNDX: get started'
        href: /products/openndx/get-started/
      - label: 'OpenGovMail: get started'
        href: /products/opengovmail/get-started/
      - label: 'OpenSuperApp: get started'
        href: /products/opensuperapp/get-started/
  - id: help
    eyebrow: Support
    title: Get help
    intro: Every product is supported in the open, by the team that builds it.
    items:
      - title: Report an issue
        text: Found a bug? Open an issue in the product’s GitHub repository and include the version you run.
        href: /get-involved/
      - title: Report a vulnerability
        text: Security issues go to the team privately, never to a public issue. The security policy explains how.
        href: /security/
      - title: Talk to the team
        text: Planning a deployment, or need help with one? Tell us what you are building.
        href: /talk-to-us/
      - title: Contribute
        text: Code, documentation, tests and ideas are all welcome in every repository.
        href: /get-involved/
  - id: versions
    eyebrow: Release policy
    title: How versions work
    items:
      - title: How releases are numbered
        text: Versions follow major.minor.patch. Before 1.0, a minor release may include breaking changes, so read the release notes before you upgrade.
      - title: Where releases are published
        text: Every release, with its notes, is tagged in the product’s public GitHub repository.
---
