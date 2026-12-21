---
title: "Acne Scanner Apps: How Accurate Are They?"
h1: "Acne scanner apps: how accurate are they?"
description: "Acne scanner apps are decent at spotting red pimples and weaker on blackheads. What studies measured, where AI gets it wrong, and how to get a reliable scan."
lead: "An acne scanner app uses AI to read a scan of your face and estimate how severe your acne is. In the best-known smartphone study, the AI matched dermatologists' severity grade 68% of the time. It is useful for tracking your skin, but it is not a diagnosis. Here is what the studies measured."
summary:
  - "An acne scanner app estimates what is visible on your face: the type of spots, where they are and how severe the acne looks."
  - "In a 2019 study based on images of 1,072 people with acne, a smartphone AI reached 68% agreement with dermatologists on severity, about as well as dermatologists agreed with each other."
  - "The same acne AI was better on red pimples (score of 84%) than on blackheads and whiteheads (61%)."
  - "Skin tone is a blind spot of acne AI: in a review of 105 studies, only 14 reported the skin colour of the people scanned, and 4 covered the full range."
  - "None of the 41 skin apps with AI examined in a 2024 study was approved by the US health authority, and most gave little evidence for their claims."
  - "An acne scanner is most useful for comparing your own skin over time, in the same light and at the same distance, not for naming a disease."
key: acne-scan-explained
cluster: app
published: 2026-12-21
updated: 2026-12-21
sources:
  - title: "Development and accuracy of an artificial intelligence algorithm for acne grading from smartphone photographs (2019)"
    publisher: "Seité S et al., Experimental Dermatology"
    url: "https://pubmed.ncbi.nlm.nih.gov/31446631/"
  - title: "Artificial Intelligence in the Assessment and Grading of Acne Vulgaris: A Systematic Review (2025)"
    publisher: "Traini DO et al., Journal of Personalized Medicine"
    url: "https://pubmed.ncbi.nlm.nih.gov/40559101/"
  - title: "Artificial Intelligence Use in Acne Diagnosis and Management-A Scoping Review (2026)"
    publisher: "Frederickson KL et al., International Journal of Dermatology"
    url: "https://pubmed.ncbi.nlm.nih.gov/41199593/"
  - title: "Current State of Dermatology Mobile Applications With Artificial Intelligence Features (2024)"
    publisher: "Wongvibulsin S et al., JAMA Dermatology"
    url: "https://pubmed.ncbi.nlm.nih.gov/38452263/"
  - title: "Diagnostic Accuracy of Artificial Intelligence Applications on a Diverse Skin Image Set (2026)"
    publisher: "Shah AK, Agarwal M, Cureus"
    url: "https://pubmed.ncbi.nlm.nih.gov/41769537/"
  - title: "Reliability of dermatologists in acne lesion counts and global assessments (2006)"
    publisher: "Tan JK et al., Journal of Cutaneous Medicine and Surgery"
    url: "https://pubmed.ncbi.nlm.nih.gov/17234113/"
  - title: "Using Network Oriented Research Assistant (NORA) Technology to Compare Digital Photographic With In-Person Assessment of Acne Vulgaris (2018)"
    publisher: "Singer HM et al., JAMA Dermatology"
    url: "https://pubmed.ncbi.nlm.nih.gov/29261843/"
  - title: "Skin lesion metrics: role of photography in acne (2014)"
    publisher: "Chiang A et al., The Journal of Dermatological Treatment"
    url: "https://pubmed.ncbi.nlm.nih.gov/23758271/"
  - title: "Critical analysis of features and quality of applications for clinical management of acne (2019)"
    publisher: "Sambhi RD et al., Dermatology Online Journal"
    url: "https://pubmed.ncbi.nlm.nih.gov/31735002/"
  - title: "Treatment: Acne"
    publisher: "NHS"
    url: "https://www.nhs.uk/conditions/acne/treatment/"
faq:
  - q: "Are acne scanner apps accurate?"
    a: "Reasonably, for estimating severity. In a 2019 study, a smartphone AI agreed with dermatologists on the severity grade 68% of the time, about the level at which the dermatologists agreed with each other. It was weaker on blackheads and whiteheads than on red pimples. Results vary a lot from one app to another, and few apps publish theirs."
  - q: "Can an app diagnose acne?"
    a: "No. An app estimates what is visible on your skin. It cannot feel a lump under the skin, take a sample or examine you. In a 2026 test on 102 images of skin lesions (half of them cancers, not acne), four AI apps, including ChatGPT, found the right diagnosis 22% of the time on average."
  - q: "Do acne scanners work on dark skin?"
    a: "This is poorly documented. In a review of 105 studies on AI and acne, only 14 reported skin colour, and 4 included the full range of skin tones. If the result does not match what you see in the mirror, trust the mirror and a doctor over the app."
  - q: "Can an acne scanner tell fungal acne from regular acne?"
    a: "We found no study showing that. Fungal acne is confirmed with a skin sample seen under a microscope. An app can point out that your bumps look alike, but it cannot confirm a yeast."
  - q: "How often should I scan my face?"
    a: "Every two to four weeks is enough to see a trend, since acne treatments are usually judged over 6 to 8 weeks. Daily scans mostly show changes in light and passing redness. No study has tested the ideal frequency."
  - q: "Is it safe to scan my face with an app?"
    a: "Read the privacy policy first. A 2024 study of 41 skin apps with AI criticised their lack of transparency on data and privacy. Look for what is kept, for how long, who can see it and how to delete it."
related: []
---

## The short answer

An acne scanner app is good enough to follow your skin over time, and not good enough to diagnose you. The best evidence we have: a smartphone AI that gave the same severity grade as dermatologists 68% of the time, which is close to how often the dermatologists agreed among themselves.

| Question | What an acne scan can do | What it cannot do |
|---|---|---|
| How severe is it? | Give an estimate close to a specialist's | Give a medical grade you can treat from |
| Red pimples | Spot most of them | Tell how deep they go |
| Blackheads and whiteheads | Spot part of them | Count them reliably |
| Is it getting better? | Compare scans made the same way | Prove that a product is the reason |
| Is it really acne? | Say that it looks like acne | Rule out rosacea, fungal acne or another condition |

One thing to know before you read on: we make an acne app, AcneTrack. So we list the limits below with the same care as the strengths, and every figure comes from a published study that is not ours.

> **Want to see what a scan gives?** The [AcneTrack app](/#download) combines a face scan with a questionnaire, then shows the probable causes of your breakouts and a plan with a morning and evening routine.

## How does an acne scanner work?

An acne scanner compares your face with thousands of images already labelled by dermatologists. The software learned from those images what a red pimple, a blackhead or a mark looks like, and looks for the same patterns on you.

Most apps give one or more of these results:

- **the type of spots**: red pimples, blackheads and whiteheads, marks left by old spots;
- **the areas affected**: forehead, cheeks, chin;
- **a severity level**, often shown as a score.

A scan only sees the surface. It knows nothing about your cycle, your stress, your creams or how long this has lasted. That is why some apps, ours included, add a questionnaire. For what the location of your spots can and cannot tell you, read our guide to [acne on the chin, forehead and cheeks](/guides/acne-on-chin-forehead-cheeks/).

## How accurate is acne AI? What the studies measured

The reference study dates from 2019. Researchers trained a smartphone AI on 5,972 images of 1,072 people with acne, graded by three dermatologists.

- **Severity:** 68% agreement with the dermatologists for the final version. An earlier version, tested on 53 patients, reached only 48%.
- **Red pimples:** a combined score of 84% (it takes into account both missed spots and false alarms).
- **Marks left by spots:** 72%.
- **Blackheads and whiteheads:** 61%, the weakest result.

You will also see much higher numbers. A 2025 review of 29 studies reports accuracy of up to 97.6%, but in controlled settings, on carefully chosen images. Its authors note that these systems have rarely been tested on outside data. **An accuracy figure in an advert means little if you do not know on whom, and how, it was measured.**

## Do dermatologists agree with each other?

Not always, and this puts the 68% in perspective. In the 2019 study, dermatologists working from images gave the same grade 59% of the time, and 67% of the time when they saw the patients in person.

An older study asked 11 dermatologists to assess the same six patients twice in one day. Some gave almost identical counts both times, others very different ones. Training made the group more consistent.

An expert looking at a good image still does well. In a study of 69 patients who used an iPhone after being shown how, the assessment from their images agreed strongly with the one made in person.

## Where acne scanners go wrong

Five situations are known to skew the result.

- **Light and phone.** In the 2019 study, iPhone images came out redder than Android ones, and this influenced the severity the dermatologists gave.
- **Small or deep spots.** A review of imaging in acne notes that images do not show depth, and that they play down small spots and redness.
- **Skin tone.** Out of 105 studies on AI and acne, only 14 reported skin colour, and 4 covered the full range. In another review, about half of the studies were done mostly on East Asian people.
- **Marks taken for pimples.** Marks left by old spots were recognised less well than active red pimples.
- **Conditions that look like acne.** Rosacea, irritation or [fungal acne](/guides/fungal-acne-vs-acne/) can look very similar on a screen.

## What nobody has shown

- **No study shows that scanning your skin improves your acne.** We found studies on accuracy, none on whether people who use a scanner end up with fewer spots.
- **Most apps publish nothing.** In 2024, researchers examined 41 skin apps with AI. None was approved by the US Food and Drug Administration, and only two said so. The authors found little evidence, little input from dermatologists and little transparency.
- **This applies to us too.** We have not published a clinical study of the AcneTrack scan. AcneTrack is not a medical device: it helps you understand and follow your skin, and it does not replace a doctor.

## How to get a reliable scan

What matters is changing nothing except time. If the light, the distance and the hour are the same, the difference between two scans has a chance of coming from your skin.

1. **Same light.** Face a window, in daylight, with no direct sun and no flash.
2. **Clean skin, no make-up.** Wait a few minutes after washing, until the redness settles.
3. **Same distance, same angle.** Phone at eye level, neutral face, hair tied back.
4. **No beauty filter**, and a clean lens.
5. **Every two to four weeks.** Acne changes slowly, and daily scans mostly show noise.

Then look at the trend over several scans, never at a single score. A score that drops by a few points after a bad night does not mean that your routine has failed.

> **Compare scans, not memories.** AcneTrack keeps your scans so you can place before and after side by side, and its skin diary records what changed in the meantime: sleep, stress, a new product.

## How to choose an acne scanner app

Five questions to ask before you hand over your face:

- Does the app say clearly that it does not make a diagnosis?
- Does it explain what it measures, and what it does not?
- Does it say what happens to your images, and how to delete them?
- Does it send you to a doctor when acne is severe?
- Does it promise a result? If so, walk away.

A 2019 analysis of acne apps found 25 that could help people manage their acne, out of more than 600 results in the app stores. Quality varied, and none had all ten features the authors considered important.

Be careful with the word "scanner", too: many "acne scanners" check the ingredients of your products and not your skin. For that, use our [pore-clogging ingredient checker](/tools/comedogenic-ingredient-checker/).

## When to see a doctor instead

Skip the app and see a doctor if your spots are deep, painful or leave scars, if your skin is hot and swollen, or if acne is affecting your mood. The NHS also advises it when treatments you bought yourself do not help. For a mole that is changing or a sore that does not heal, no app is a substitute for an examination: book an appointment.

> **Bring your history to the appointment.** Your AcneTrack scans and skin diary show your doctor how your skin has changed over the past months, which is hard to describe from memory.
