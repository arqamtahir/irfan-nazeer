---
title: "Catching Misconfigurations Before They Ship: Scanning Infrastructure as Code"
date: "2026-03-18"
excerpt: "Most cloud breaches aren't exotic exploits — they're misconfigurations. When your infrastructure is code, you can catch those misconfigurations the same way you catch bugs: automatically, before they're applied."
category: "DevSecOps"
tags: ["iac", "terraform", "cloud-security", "policy-as-code"]
slug: "scanning-infrastructure-as-code"
draft: false
---

Walk through the post-mortems of cloud security incidents and a pattern emerges. It's rarely a zero-day. It's a storage bucket left public, a security group open to `0.0.0.0/0`, an unencrypted volume, an over-permissive IAM policy. Mundane, preventable misconfigurations — applied by well-meaning engineers under deadline pressure.

The good news: when your infrastructure is defined as code, those misconfigurations are *visible in a diff* before they ever reach a cloud account. You just have to look.

## Scan the plan, not just the production account

Cloud posture management tools that scan your live environment are useful, but they tell you about problems that already exist. Scanning your Terraform, CloudFormation, or Bicep in the pull request tells you about problems *before they exist*. That's the shift: move the check from detection to prevention.

```hcl
# A scanner flags this in the PR — before it's ever applied
resource "aws_s3_bucket" "data" {
  bucket = "company-customer-data"
}

resource "aws_s3_bucket_public_access_block" "data" {
  bucket                  = aws_s3_bucket.data.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}
```

Wire an IaC scanner into CI so every infrastructure change is checked against a baseline of secure defaults — encryption at rest, no public exposure, least-privilege IAM, logging enabled. Fail the build on high-severity findings, annotate the rest.

## Write policy as code

Off-the-shelf rules cover the common cases, but every organization has its own invariants: *every* resource must carry a cost-center tag, databases must never be publicly routable, only approved regions are allowed. Encode those as policy-as-code so they're enforced consistently rather than living in a wiki nobody reads.

```rego
# Conceptual OPA/Rego policy: deny public databases
deny[msg] {
  resource := input.resource_changes[_]
  resource.type == "aws_db_instance"
  resource.change.after.publicly_accessible == true
  msg := sprintf("Database %s must not be publicly accessible", [resource.address])
}
```

Policy-as-code turns "please remember to" into "the pipeline won't let you." That's the difference between a guideline and a guarantee.

## Bake security into the modules

The highest-leverage move is to make the secure configuration the *default* one. If teams consume reusable Terraform modules where encryption, access blocking, and logging are already wired in, most misconfigurations never get written in the first place. Scanning is your safety net; secure modules are the thing that means you rarely need it. Building this way is a large part of how I cut manual configuration effort in half while keeping environments consistent and auditable across AWS, Azure, and GCP.

## Drift is a security problem too

Code-defined infrastructure only stays secure if reality matches the code. Someone clicks something in the console during an incident, and now your live environment diverges from what you reviewed. Detect drift on a schedule and treat it as the security signal it is — an unreviewed change to production. Reconcile by codifying the change properly or reverting it.

Misconfigurations are boring, and that's exactly why they're dangerous — they don't feel like security work. Scanning infrastructure as code turns the boring, preventable failures into something a pipeline catches automatically, so your attention is free for the problems that actually need a human.
