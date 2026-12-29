/** Long-form SEO guides keyed by exam slug. Content is original study material, not official exam text. */

import { CDL_GUIDES } from "./cdl-guides";
import type { ExamGuide, ExamGuideFaq } from "./exam-guide-types";

export type { ExamGuide, ExamGuideFaq };

export const EXAM_GUIDES: Record<string, ExamGuide[]> = {
  cdl: CDL_GUIDES,
  "epa-608": [
    {
      slug: "type-1-vs-type-2",
      title: "Generally, Chillers Belong to Which EPA Leak Repair Category?",
      seoTitle: "Generally, Chillers Belong to Which EPA Leak Repair Category?",
      seoDescription:
        "Comfort cooling, at 10%, when the chiller cools a building and the charge is 50 lb or more. A manufacturing chiller is industrial process refrigeration at 30%.",
      intro:
        "Generally, chillers belong to which EPA leak repair category: comfort cooling, at 10%, when the machine cools a building and the charge is 50 lb or more. A chiller on a manufacturing line is industrial process refrigeration at 30%.",
      markdown: `## Generally, chillers belong to which EPA leak repair category?

**Comfort cooling, at 10%**, when the chiller cools a building. The annual leak-rate rule in [40 CFR 82.157](https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-82/subpart-F/section-82.157) starts once the full charge is **50 lb or more**. A chiller built into a manufacturing line is **industrial process refrigeration, at 30%**. The word “chiller” does not pick the category. The use does.

| Use | Annual leak rate | A chiller that fits |
| --- | --- | --- |
| Comfort cooling | **10%** | Cools a building, an office, or other occupied space |
| Commercial refrigeration | **20%** | A supermarket rack, not a building chiller |
| Industrial process refrigeration | **30%** | Part of a manufacturing line |

The rate is refrigerant added over the past 12 months, divided by the full charge. Over the rate, the owner repairs, mothballs, or retires the appliance. The usual repair clock is **30 days**. Under 50 lb, this table does not apply.

Work three machines before you mark the four-choice item:

- **600 lb** centrifugal chiller, office building, **48 lb** added in a year. 48 / 600 is **8%**. Comfort cooling allows **10%**. The leak-rate trigger is not met. You still may not vent.
- Same **600 lb** office chiller, **90 lb** added. 90 / 600 is **15%**. That is over **10%**, and the charge is over **50 lb**, so the leak has to be repaired.
- **500 lb** chiller on a plastics line, **100 lb** added. 100 / 500 is **20%**. The use is industrial process refrigeration. **20%** is under the **30%** line, so that trigger is not met. The same 20% on a building chiller would be over the comfort-cooling line.

Low-pressure chillers are still **Type III** equipment. Type III is the certification type. Comfort cooling is the leak category. A Type II card does not become a Type III card because the leak rate was 10%, and a Type III chiller does not skip the leak-rate rule because it runs in a vacuum.

What is the definition of a Type II appliance is the next section: a medium-, high-, or very-high-pressure appliance that is not a small appliance and not car A/C. Practice the section on the [EPA 608 practice test](/exams/epa-608/practice-test). The pass line on that section is [18 of 25](/exams/epa-608/guides/passing-score).

### Four questions on the chiller leak category

**1. Generally, chillers belong to which EPA leak repair category?**

- A. Industrial process refrigeration, because a chiller is industrial equipment
- B. Comfort cooling, when the chiller cools a building
- C. Commercial refrigeration, because the refrigerant was bought from a supply house
- D. No category. Type III machines are exempt from leak rates

**Answer: B.** A chiller that cools a building is **comfort cooling**. The annual rate is **10%** once the charge is **50 lb or more**. A chiller built into a manufacturing process is industrial process refrigeration at **30%**. Type III is which card you need. It is not the leak category.

**2. A 600 lb centrifugal chiller cools an office. You add 90 lb over 12 months. What is required?**

- A. Nothing. 15% is under the 20% commercial-refrigeration rate
- B. Repair. 15% is over the 10% comfort-cooling rate, and the charge is over 50 lb
- C. Repair only if the refrigerant is R-11
- D. Retire it the same day. There is no repair clock

**Answer: B.** 90 / 600 is **15%**. An office chiller is comfort cooling, so the line is **10%**. The charge clears **50 lb**. The usual repair clock is **30 days**, unless the owner mothballs or retires the appliance. The refrigerant does not change the category.

**3. A 500 lb chiller is part of a plastics line. You add 100 lb in a year. Which category applies, and does the rate trigger repair?**

- A. Comfort cooling at 10%, so 20% triggers repair
- B. Industrial process refrigeration at 30%. 20% is under 30%, so the leak-rate trigger is not met
- C. Commercial refrigeration at 20%, and 20% is exactly a fail
- D. Type III machines have no leak-rate rule

**Answer: B.** The machine is part of manufacturing, so the category is **industrial process refrigeration**. 100 / 500 is **20%**, under **30%**. That same 20% on a building chiller would be over the comfort-cooling line. You still may not vent the 100 lb.

**4. A 45 lb split cools a shop office and loses 9 lb in a year, which is 20%. Which statement is true?**

- A. Comfort cooling at 10%, so 20% must be repaired under the leak-rate rule
- B. The leak-rate program starts at 50 lb. A 45 lb system is under that floor
- C. Every system that loses 10% or more must be retired
- D. Under 50 lb the category switches to commercial refrigeration

**Answer: B.** [40 CFR 82.157](https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-82/subpart-F/section-82.157) applies the annual rates to appliances with a full charge of **50 lb or more**. A 45 lb system is under that floor. The **20%** figure is the commercial-refrigeration rate. It does not reclassify a small comfort-cooling split, and it does not create a repair duty the rule does not impose.

## What is the definition of a Type II appliance?

**A medium-, high-, or very-high-pressure appliance that is not a small appliance and not motor-vehicle air conditioning.** Splits, rooftops, walk-ins, and supermarket racks are the usual machines. A factory-sealed unit with **5 lb or less** is Type I even when the refrigerant is R-410A. A passenger car is **Section 609**.

That assignment is [40 CFR 82.161](https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-82/subpart-F/section-82.161): anyone who maintains, services, repairs, or disposes of those appliances (except small appliances, MVACs, and MVAC-like appliances) must be a Type II technician. EPA’s public pages often shorten the same line to high- and very-high-pressure. The machines do not change.

Pressure class is a number at 104°F, from [40 CFR 82.152](https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-82/subpart-F/section-82.152), not a guess about how the system feels:

| Class | Liquid saturation pressure at 104°F | Refrigerant examples | Card, if you open it |
| --- | --- | --- | --- |
| Medium | 45 to 170 psia | R-134a, R-12, R-500 | Type II, unless it is a small appliance |
| High | 170 to 355 psia | R-22, R-410A, R-407C, R-502 | Type II, unless it is a small appliance |
| Very high | Above 355 psia, or a critical temperature below 104°F | R-13, R-23, R-503 | Type II |
| Low | Below 45 psia | R-11, R-123, R-113 | Type III |

## Name the machine

- **Window unit**, factory sealed, 2 lb of R-410A → **Type I**. The gas is high-pressure. The factory seal and the charge under 5 lb win.
- **3-ton split**, field charged with R-410A → **Type II**.
- **Walk-in cooler** or a **supermarket rack** → **Type II**.
- **Reach-in charged in the field**, even under 5 lb → **Type II**. Field-charged equipment is never a small appliance.
- **Centrifugal chiller** on R-123 → **Type III**.
- **Passenger-car A/C** → Section 609, not Type II.
- **A bus that uses R-22** → Type II. EPA treats that as high-pressure equipment, not as passenger-car A/C.

The card that adds Type I and Type III on top of this appliance is [universal 608](/exams/epa-608/guides/universal). Practice the section itself on the [Type II practice test](/exams/epa-608/type-2). The four-section drill is the [EPA 608 practice test](/exams/epa-608/practice-test). [epa 608 certification](/exams/epa-608/practice-test) is the card that drill is for. [Which one of the following requires HVAC technicians to have certification in working with refrigerants](/exams/epa-608/guides/who-needs-certification) is the Clean Air Act.

## The short answer

| Certification | Equipment you may service | Typical job |
| --- | --- | --- |
| **Core + Type I** | Factory-sealed appliances with **5 lb or less** of refrigerant | Domestic refrigerators, window A/C, dehumidifiers, vending machines |
| **Core + Type II** | Medium-, high-, and very-high-pressure appliances that are **not** small appliances or car A/C | Split systems, rooftops, walk-ins, supermarket racks |
| **Core + Type III** | Low-pressure appliances | Centrifugal chillers (R-11, R-123 and similar) |
| **Universal** | All of the above | Core + Type I + Type II + Type III |

Core is required for every type. Passing Core plus one type earns that type. Passing Core plus all three earns **Universal**, which most HVAC/R shops want.

Motor vehicle air conditioning is **Section 609**, not 608. A Type II card does not let you empty a car's A/C system.

Type I, Type II, and Type III are the **EPA 608 types**. The card that covers every type is not a fourth equipment category. Shops call that card [universal 608](/exams/epa-608/guides/universal). This page is which single type matches the equipment you open.

## EPA Type 1 certification is required for

An **EPA Type 1 certification** is required for anyone who **maintains, services, or repairs small appliances**. A small appliance was fully manufactured, charged, and hermetically sealed in a factory with **five pounds or less** of refrigerant. Window units, domestic refrigerators, dehumidifiers, and vending machines are the usual list.

Disposing of a small appliance does not, by itself, require Type I. Opening it for service does. Field-charged equipment is never Type I, even under 5 lb.

## Type I — small appliances

A small appliance is **fully manufactured, charged and hermetically sealed in a factory** with **five pounds or less** of refrigerant.

Field-charged equipment is never Type I, even if the charge is under 5 lb. An 8 lb R-410A split system is Type II.

Numbers Type I hammers:

- Working compressor: recover **90%** or pull **4 in. Hg**
- Dead compressor: recover **80%** or pull **4 in. Hg**
- Passive (system-dependent) recovery: appliances with **15 lb or less** only
- Recovery gear manufactured after **November 15, 1993** must be certified

If you mostly swap refrigerators, window units and vending machines, Type I plus Core is enough. If you also braze on splits, you need Type II.

Practice the [EPA 608 Type 1 practice test](/exams/epa-608/type-1).

## EPA Type 2 certification — high-pressure appliances

An **EPA Type 2 certification** covers the residential and light-commercial HVAC/R section: condensing units, packaged rooftops, refrigeration racks, and very-high-pressure industrial gases such as R-13 / R-23 / R-503.

It is **not** defined by “the pressure feels high.” R-410A is Type II. A window unit with R-410A that left the factory sealed with 2 lb is still Type I.

Numbers Type II hammers:

- Leak-repair program starts at **50 lb** of charge
- Leak-rate thresholds: comfort cooling **10%**, commercial refrigeration **20%**, industrial process **30%**
- Repair clock is typically **30 days** (or mothball / retire)
- Evacuation table (post-11/15/93 equipment): R-22 under 200 lb → 0 in. Hg; R-22 200 lb or more → 10 in. Hg; other high-pressure 200 lb or more → **15 in. Hg**; very-high-pressure → 0 in. Hg
- Recover **liquid first** when you can; never pressurize with oxygen or compressed air

If you install or service split systems, you want Type II. Most techs who take Type II also take Type I and Type III in the same sitting and walk out Universal.

Practice the [EPA 608 Type 2 practice test](/exams/epa-608/type-2).

## Type III — low-pressure appliances

Type III is almost entirely **centrifugal chillers** that operate in a vacuum on the low side (R-11, R-113, R-123 and similar). Air leaks **in**. Purge units exist because of that.

Numbers Type III hammers:

- Leak test: do not exceed about **10 psig**
- Rupture disc: typically **15 psig**
- Major-repair evacuation (post-11/15/93 equipment): **25 mm Hg absolute**
- Charge **vapor first** so water in the tubes does not freeze, then liquid
- Excessive purge run-time means the machine is leaking

A Type II tech is not certified to open a low-pressure chiller. A Type III tech is not certified to recover a split system.

Practice the [epa 608 practice test type 3](/exams/epa-608/practice-test). The Type III-only set is [low-pressure chiller questions](/exams/epa-608/type-3).

## Which combination should you book?

- **Appliance repair only** → Core + Type I
- **Residential / light commercial HVAC** → Core + Type I + Type II (add Type III if your shop has chillers)
- **Chiller plant / facilities** → Core + Type III (add Type II if you also own rooftops)
- **Default for employment** → [EPA universal certification](/exams/epa-608/guides/universal) (Core + I + II + III), also called 608 universal

You can add a type later. Credit for sections you already passed is kept; you retake only the section you need.

## How CertReady maps to the real exam

Each official section is 25 questions, **18 correct (72%)** to pass. CertReady’s mock exam is a 25-question timed mix so you practice that pacing. Drill one type until you are consistently above 80% on that category, then sit a [full mock](/mock/epa-608).

See the [EPA 608 passing score](/exams/epa-608/guides/passing-score), [EPA universal certification](/exams/epa-608/guides/universal), and [taking the exam online](/exams/epa-608/guides/certification-online). [Which one of the following requires HVAC technicians to have certification in working with refrigerants](/exams/epa-608/guides/who-needs-certification) is the Clean Air Act.`,
      faq: [
        {
          question: "Generally, chillers belong to which EPA leak repair category?",
          answer:
            "Comfort cooling, at 10%, when the chiller cools a building and the charge is 50 lb or more. A chiller used in a manufacturing process is industrial process refrigeration at 30%. The category follows the use, not the word chiller. Type III is the certification type, not the leak category.",
        },
        {
          question: "What is the definition of a Type II appliance?",
          answer:
            "A medium-, high-, or very-high-pressure appliance that is not a small appliance and not motor-vehicle air conditioning. Splits, rooftops, walk-ins, and racks are the common cases. A factory-sealed unit with 5 lb or less is Type I. A passenger car is Section 609.",
        },
        {
          question: "What is universal 608?",
          answer:
            "Universal 608 is Core plus Type I, Type II, and Type III. It is not a separate kind of appliance. A Type II appliance is one of the three equipment classes on that card.",
        },
        {
          question: "Is Type 1 easier than Type 2?",
          answer:
            "Type I is shorter on leak-rate tables, but it still tests exact recovery percentages and the small-appliance definition. Type II is heavier on evacuation levels and the 50 lb leak-repair rule. Technicians fail both by mixing the numbers across types.",
        },
        {
          question: "Do I need Type I if I already have Type II?",
          answer:
            "Yes, if you will open factory-sealed small appliances. Type II does not cover Type I equipment. Universal is the way to stop worrying about the boundary.",
        },
        {
          question: "Can I take Type II without Core?",
          answer:
            "No. Core is required for every 608 type. Most providers sit you for Core and the types you selected in one appointment.",
        },
        {
          question: "Type I certification is required for which equipment?",
          answer:
            "Small appliances: factory-built, factory-charged, and hermetically sealed with five pounds or less of refrigerant. That is service and repair. Disposal of a small appliance alone does not require the card.",
        },
      ],
    },
    {
      slug: "passing-score",
      title: "EPA 608 Passing Score",
      seoTitle: "EPA 608 Passing Score? 18 of 25 (Miss 7)",
      seoDescription:
        "18 of 25. The EPA 608 passing score is 18 correct on each section, so you can miss 7. 17 of 25 fails that section. Universal is four separate scores.",
      intro:
        "The EPA 608 passing score is 18 of 25 on each section you sit. You can miss 7. 17 of 25 fails that section even when every other section is perfect.",
      markdown: `## EPA 608 passing score

**18 of 25.** That is 72% on each section you sit, so you can miss 7. 17 of 25 fails that section.

On the proctored exam the line is **18 out of 25**. **15 out of 25** fails. **20 out of 25** and **21 out of 25** are stricter than the rule. The exam does not use those cutoffs.

| Section | Questions | Correct to pass | Fail |
| --- | --- | --- | --- |
| Core | 25 | 18 | 17 or fewer |
| Type I | 25 | 18 | 17 or fewer |
| Type II | 25 | 18 | 17 or fewer |
| Type III | 25 | 18 | 17 or fewer |

Universal is not a fifth exam. It is Core + I + II + III, each at 18/25. That is 100 questions and **four** independent bars.

## Score one sitting

Write the four scores in order: Core, Type I, Type II, Type III. The EPA 608 passing score applies to each one. It is not an average of the morning.

- **18, 18, 18, and 18** — every section passes. That sitting can produce Universal.
- **25, 25, 17, and 25** — Type II is one short. You keep Core, Type I, and Type III, and you retake Type II. The three perfect scores do not move the 17 up to 18.
- **17, 25, 25, and 25** — Core is one short. No type is awarded from that sitting, even with three perfect type scores.
- **15 out of 25** is the choice people mark on the four-choice item. It is three short of 18, so that section fails. **20 out of 25** and **21 out of 25** pass, and the proctored exam does not require them.

## What happens if you fail one section

You keep the sections you passed. You retake only the failed section (and pay that provider’s retake fee). There is no waiting period in the federal rule; providers set their own scheduling.

If you fail Core, you cannot be awarded any type from that sitting, because every type requires Core.

## Closed book vs Type I

Core, Type II, Type III and Universal are **closed-book** and **proctored** (in person or live online proctoring, depending on the organization).

Some providers still offer a **Type I-only** exam that is open-book and not proctored. If you plan to walk out Universal, assume closed-book for everything and study that way.

## Time and format

EPA does not publish a single nationwide time limit the way some state boards do. Each EPA-approved certifying organization (ESCO, RSES, Mainstream, HVAC Excellence and others) sets seating time. Plan on roughly a minute per question; CertReady’s mock is **25 questions in 30 minutes** so the clock feels familiar.

Questions are multiple choice. The traps are the numbers: 80 vs 90, 10 vs 15 in. Hg, 10% vs 20% vs 30% leak rates, 10 psig vs 15 psig, 25 mm Hg absolute vs 25 in. Hg vacuum.

## How hard is the EPA 608 test?

It is a short closed-book quiz, not a multi-hour trade exam. Each section is 25 questions and you need 18 right. People who fail are usually not "bad at HVAC." They mixed a Type 1 recovery percentage with a Type 2 vacuum, or they treated Universal as one average score.

If you can fill the [numbers table](/exams/epa-608/study-guide) from memory and hold **80%+** on the [EPA 608 practice test](/exams/epa-608/practice-test), the live sitting is manageable. If you are still guessing 80 versus 90, or 10 versus 15 in. Hg, it will feel hard — those are the questions.

Core, Type II, Type III and Universal are **closed book**. Some organizations still offer a Type I-only exam that is open book. Booking [EPA universal certification](/exams/epa-608/guides/universal) means closed book for the whole sitting. Taking it [online with a live proctor](/exams/epa-608/guides/certification-online) does not open the book.

## How high you should score in practice

Passing is 72%. That is not a study target.

- Below **75%** on a CertReady category → you do not know that section yet
- **80–85%** → book the exam soon, keep drilling misses
- **90%+** on mixed mocks → you have margin for a bad night of sleep

Use category scores, not one overall percentage. A 90% mock that hid a 60% Type III is how people fail Universal by one section.

## Study to the 72% line

1. Memorize the [numbers table](/exams/epa-608/study-guide) until you can fill it from a blank page.
2. Practice [Core](/exams/epa-608/core), then each type, until that category is above 80%. Those drills are the [EPA 608 practice test](/exams/epa-608/practice-test). The low-pressure block is the [epa 608 practice test type 3](/exams/epa-608/practice-test). [epa 608 certification](/exams/epa-608/practice-test) is the card they are for: Core plus each type, 18 of 25 on every section. The drill for that card is the [608 certification practice test](/exams/epa-608/practice-test). The same set, in the word order people type, is the [practice 608 epa test](/exams/epa-608/practice-test). The plural search is [608 practice exams](/exams/epa-608/practice-test): the same 25-question sets, 18 to pass. The card-and-drill word order is the [608 epa certification practice test](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The short name for that drill is the [608 practice test](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The same drill, with EPA after 608, is the [608 epa practice test](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The exam wording for that drill is the [epa 608 practice exam](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The free set is the [free epa 608 practice test](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The question wording for that drill is the [epa 608 practice questions](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The same free set, with free after 608, is the [epa 608 free practice test](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The sitting those drills are for is the [epa 608 test](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The shorter search for that same drill is the [epa practice test](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The exam wording with 608 first is the [608 epa practice exam](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The same drill, with 608 last, is the [epa practice test 608](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The same drill, with practice first, is the [practice epa 608 test](/exams/epa-608/practice-test): 25 questions a section, 18 to pass. The same drill, with test before practice, is the [epa 608 test practice](/exams/epa-608/practice-test): 25 questions a section, 18 to pass.
3. Sit timed [mock exams](/mock/epa-608). Review every miss — the explanation is the lesson.
4. Re-drill only the weak category. Do not grind Core if Type II leak rates are the problem.

All CertReady items are original practice questions, not the live exam. The live exam is administered by an EPA-approved organization, not by EPA and not by CertReady.

Read [what is the definition of a Type II appliance](/exams/epa-608/guides/type-1-vs-type-2) if you are still deciding how many sections to book. [Generally, chillers belong to which EPA leak repair category](/exams/epa-608/guides/type-1-vs-type-2) is comfort cooling at 10% when the machine cools a building. The employment default is [EPA universal certification](/exams/epa-608/guides/universal). Many techs sit the [online exam](/exams/epa-608/guides/certification-online). [Which one of the following requires HVAC technicians to have certification in working with refrigerants](/exams/epa-608/guides/who-needs-certification) is the Clean Air Act.`,
      faq: [
        {
          question: "What is the EPA 608 passing score?",
          answer:
            "18 of 25 on each section. You can miss 7. 17 of 25 fails that section even if another section was perfect. Universal is four separate 18-of-25 scores, not an average.",
        },
        {
          question:
            "How many questions must you answer correctly in each EPA 608 certification section to pass the proctored exam?",
          answer:
            "18 out of 25. Not 15 out of 25, and not 20 or 21 out of 25. 18 is the line on the proctored exam. 17 fails that section even if another section was perfect.",
        },
        {
          question: "Is the EPA 608 passing score 70% or 72%?",
          answer:
            "72%. You need 18 of 25 correct on each section. 70% would be 17.5 questions; the cutoff is 18 whole questions.",
        },
        {
          question: "Does Universal require 72% overall?",
          answer:
            "No. Universal requires 72% on Core and on each of Type I, II and III. Averaging across sections does not help.",
        },
        {
          question: "Can I fail Type III and still get Type I and Type II?",
          answer:
            "Yes, if you passed Core plus those types in the same or earlier sittings. You receive the types you passed and retake Type III later.",
        },
        {
          question: "How easy is it to get EPA 608?",
          answer:
            "Each section is 25 questions and you need 18 correct (72%). Core, Type II, Type III and Universal are closed book. Technicians who memorize the recovery, leak-rate and evacuation numbers, and who practice above 80% on each section, usually pass. Mixing Type 1 percentages with Type 2 vacuums is how people fail one section at 17.",
        },
        {
          question: "Is the EPA 608 test open book?",
          answer:
            "Core, Type II, Type III and Universal are closed book and proctored, in person or with a live online proctor. Some organizations still offer a Type I-only exam that is open book. If you are sitting Universal, study as if you cannot bring notes.",
        },
      ],
    },
    {
      slug: "who-needs-certification",
      title:
        "Which One of the Following Requires HVAC Technicians to Have Certification in Working with Refrigerants?",
      seoTitle:
        "Which One of the Following Requires HVAC Technicians to Have Certification in Working with Refrigerants? The Clean Air Act",
      seoDescription:
        "The Clean Air Act. Not the employer, the Environmental Protection Agency, or a state certification board. Section 608 is that requirement.",
      intro:
        "Which one of the following requires HVAC technicians to have certification in working with refrigerants: the Clean Air Act, not the employer, not the Environmental Protection Agency, and not a state certification board. There is no federal age minimum. An apprentice may work only while a certified technician supervises.",
      markdown: `## Which one of the following requires HVAC technicians to have certification in working with refrigerants?

**The Clean Air Act.** Not the employer, not the Environmental Protection Agency, and not a state certification board.

| Choice on the item | What it actually is | How to mark it |
| --- | --- | --- |
| The employer | A shop rule that can keep you off a system | Not the federal requirement |
| The Environmental Protection Agency | The agency that writes 40 CFR 82.161 and approves the test | Not a second law |
| The Clean Air Act | Section 608, the statute | This is the requirement |
| A state certification board | A state HVAC or contractor license | Separate from Section 608 |

Section 608 of the Clean Air Act is the line that item is pointing at. EPA carries the statute out in [40 CFR 82.161](https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-82/subpart-F/section-82.161). EPA does not sit you for the exam and does not print the card. An employer can still refuse to let an uncertified tech open a system. A state board can still require its own license. Neither choice replaces the Act.

An apprentice may do that work only while a certified technician closely and continually supervises it. The card itself is still EPA Section 608, also called 608 certification. Types of equipment, including what a Type II appliance is, are in [Type 1 vs Type 2 vs Type 3](/exams/epa-608/guides/type-1-vs-type-2). The score on each section is [18 of 25](/exams/epa-608/guides/passing-score).

## What is 608 certification?

**608 certification** is **EPA 608 certification**. Both names mean **EPA Section 608** of the Clean Air Act. The card is for anyone who maintains, services, repairs, or disposes of stationary air-conditioning or refrigeration equipment that could release refrigerant, and for buying most regulated refrigerants.

It is not a public 608 certification lookup. The organization that tested you replaces a lost card. EPA does not, and CertReady does not. The card does not expire. It does not cover motor-vehicle air conditioning, which is Section 609. It does not replace a state contractor license.

Most shops want [EPA universal certification](/exams/epa-608/guides/universal) (Core plus every type). Which single type matches the equipment is [Type I vs Type II vs Type III](/exams/epa-608/guides/type-1-vs-type-2). Each section is [18 of 25](/exams/epa-608/guides/passing-score). Practice for [epa 608 certification](/exams/epa-608/practice-test) is 25 questions a section and 18 correct. A score on that page does not print the card. Practice for the proctored exam is the [EPA 608 certification practice test](/exams/epa-608/practice-test). Many techs sit the real exam [online with a live proctor](/exams/epa-608/guides/certification-online).

## What EPA Section 608 requires

Section 608 of the Clean Air Act is the federal **refrigerant certification**. It requires certification for anyone who **maintains, services, repairs or disposes of** appliances that could release ozone-depleting refrigerant (and, under later rules, many substitute refrigerants) into the atmosphere.

In shop language that means:

- You attach gauges or recovery equipment to a charged system
- You cut, braze or replace components that hold refrigerant
- You recover refrigerant before disposal
- You purchase regulated refrigerant (sales are restricted to certified technicians)

You do **not** need 608 to carry a condensing unit still in the crate, to clean a coil with the circuit sealed, or to replace a thermostat.

## What Section 608 certification allows a technician to do

**Section 608 certification allows a technician to** maintain, service, repair, or dispose of appliances that could release refrigerant into the atmosphere, and to buy the refrigerants that card covers. The work and the purchase both stop at the type on the card.

- **Type I** — factory-sealed small appliances, 5 lb or less
- **Type II** — high-pressure equipment that is not a small appliance: splits, rooftops, walk-ins, racks
- **Type III** — low-pressure chillers
- **Universal** — all three, because the card is Core plus every type

It does not allow motor-vehicle air conditioning. That work is Section 609, a different card. It does not replace a state contractor license. It does not let you vent refrigerant because recovery is slow. Which type matches the equipment is [Type 1 vs Type 2 vs Type 3](/exams/epa-608/guides/type-1-vs-type-2). The employment default is [EPA universal certification](/exams/epa-608/guides/universal).

## Which refrigerant sales are restricted

The sales restriction is the same Clean Air Act rule, in 40 CFR Part 82 Subpart F. A seller may give **ozone-depleting refrigerants and most substitute refrigerants** (HFCs, HFOs, and blends) only to a technician certified under Section 608 or Section 609, or to an employer who shows they employ one. You can buy only what your card covers.

The usual exception is a **small can under two pounds** of substitute refrigerant with a self-sealing valve, sold for motor-vehicle A/C. Equipment that already contains refrigerant is not that restricted cylinder sale. Section 609 technicians cannot buy refrigerant meant for stationary equipment, including R-22, in any size.

## Who typically sits the exam

- HVAC/R apprentices and helpers about to work on live systems
- Residential and commercial air-conditioning technicians
- Refrigeration techs (walk-ins, racks, ice machines)
- Appliance repair techs (refrigerators, window units, vending)
- Facilities and plant maintenance staff who service rooftops or chillers
- Demolition / scrap operations that drain appliances before disposal
- Anyone whose wholesaler will not sell them R-410A, R-22 or similar without a card

Employers often require **Universal** even if your first six months are only residential splits. It is one test day instead of three later.

## Who should get Section 609 instead

**Motor vehicle air conditioning (MVAC)** — cars, trucks, buses — is Section **609**. It is a different statute, a different exam, and a different card.

- Shop that only does cars → 609
- Shop that only does buildings → 608
- Shop that does both (dealership with a building plant, or a tech who moonlights) → both cards

A 608 Universal card does not authorize MVAC refrigerant service. A 609 card does not authorize a rooftop recovery.

## What 608 does *not* require

- U.S. citizenship
- A high-school diploma
- A state HVAC license (states may require a license **and** 608; they are separate)
- Recertification — **the card does not expire**
- EPA itself to administer the test — EPA **approves** organizations (ESCO, RSES, Mainstream, HVAC Excellence and others) that give the exam and print the wallet card

Fees are set by the provider, commonly on the order of a few tens of dollars up to around $150 depending on Universal vs a single type and in-person vs online proctoring.

## Which type you need

Match the equipment you will open:

- Refrigerators, window A/C, dehumidifiers → **Type I**
- Splits, rooftops, walk-ins, racks → **Type II**
- Low-pressure centrifugal chillers → **Type III**
- All of the above, or you want to be hireable → **Universal**

Details: [Type 1 vs Type 2 vs Type 3](/exams/epa-608/guides/type-1-vs-type-2). Most shops want [EPA universal certification](/exams/epa-608/guides/universal) (608 universal). Many techs sit the whole thing [online with a live proctor](/exams/epa-608/guides/certification-online).

## After you pass

- Keep the wallet card (or digital equivalent) with you when you buy refrigerant or work on systems
- Certification is valid in every U.S. state and territory
- If you lose the card, the **certifying organization** (not EPA, not CertReady) issues a replacement
- Knowingly venting refrigerant can still cost you the card and civil penalties

## How to get EPA 608 certification

1. Match the type to the equipment, or book [EPA universal certification](/exams/epa-608/guides/universal) if the shop wants all three. Comparison: [Type I vs Type II vs Type III](/exams/epa-608/guides/type-1-vs-type-2).
2. Practice [Core](/exams/epa-608/core) and each type until you are above 80%. The bar on test day is [18 of 25](/exams/epa-608/guides/passing-score) on every section.
3. Sit the exam with an EPA-approved organization (ESCO, RSES, Mainstream, HVAC Excellence, and others). EPA approves them. EPA does not hand you the card.
4. Pass each section you attempt. A failed section does not erase the sections you passed.
5. Keep the wallet card that organization prints. Wholesalers and employers ask for it. A lost card is replaced by that organization, not by EPA and not by CertReady.

Many techs test [online with a live proctor](/exams/epa-608/guides/certification-online). Closed book still applies to Core, Type II, Type III, and Universal.

## ESCO’s 2026 bank is a different product

ESCO Institute says it released an updated Section 608 test bank in August 2026, and that its 2018 exam stays available until January 1, 2027. If you book ESCO, study the manual and pressure-temperature chart that match that sitting. Other approved organizations publish their own materials and their own dates.

CertReady is not ESCO’s practice exam, the 9th edition, or the 10th. The questions here are original practice on the public rules: recovery percentages, leak rates, evacuation levels, and the venting prohibition. Use them to learn the numbers, then take the proctored exam you paid for.

## How to prepare on CertReady

1. Read the [certification requirements](/exams/epa-608/requirements) and [study guide](/exams/epa-608/study-guide)
2. Take the [free EPA 608 practice test](/exams/epa-608/practice-test)
3. Drill weak sections until you are above 80%
4. Sit a timed [mock exam](/mock/epa-608) at the [72% passing bar](/exams/epa-608/guides/passing-score)

CertReady is independent practice material. We are not affiliated with EPA or any certifying organization, and our questions are not the live exam.`,
      faq: [
        {
          question:
            "Which one of the following requires HVAC technicians to have certification in working with refrigerants?",
          answer:
            "The Clean Air Act. Not the employer, not the Environmental Protection Agency, and not a state certification board. Section 608 of the Act is the requirement. EPA writes the regulation and approves the test. An employer can demand the card as a job rule, and a state board can require a separate license.",
        },
        {
          question: "The sale of which refrigerants is restricted to technicians who are EPA certified?",
          answer:
            "Ozone-depleting refrigerants and substitute refrigerants used as refrigerants, including HFCs and HFOs. EPA’s sales restriction is 40 CFR Part 82, Subpart F, under Section 608 of the Clean Air Act. A seller may sell them to a Section 608 or Section 609 certified technician, or to an employer who shows they employ one, and only for equipment that card covers. The usual exception is a small can of substitute refrigerant, two pounds or less, with a self-sealing valve, for motor-vehicle A/C. Equipment that already contains refrigerant is not that cylinder sale.",
        },
        {
          question: "Which refrigerants can be sold only to an EPA-certified technician?",
          answer:
            "Ozone-depleting refrigerants and most substitutes, including HFCs and HFOs, with the small self-sealing MVAC can as the usual exception. The buyer has to be Section 608 or Section 609 certified, or an employer who proves they employ a certified technician, and the purchase has to match that card.",
        },
        {
          question: "What is 608 certification?",
          answer:
            "608 certification is EPA Section 608 of the Clean Air Act, the same card shops call EPA 608 certification. It covers stationary appliances that could release refrigerant, and the purchase of most regulated refrigerants. It does not cover motor-vehicle air conditioning, it does not expire, and the organization that gave the exam prints the card. EPA does not.",
        },
        {
          question: "What is EPA Section 608 certification?",
          answer:
            "EPA Section 608 certification is the same card as 608 certification and EPA 608 certification. Section 608 of the Clean Air Act requires a certified technician to maintain, service, repair, or dispose of stationary air-conditioning and refrigeration equipment that could release refrigerant, and to buy most regulated refrigerants. An EPA-approved organization gives the exam and prints the card. Motor vehicle air conditioning is Section 609, a different card.",
        },
        {
          question: "What does Section 608 certification allow a technician to do?",
          answer:
            "Maintain, service, repair, or dispose of appliances that could release refrigerant, and buy the refrigerants that card covers. Type I is small appliances, Type II is high-pressure equipment, Type III is low-pressure chillers, and Universal is all three. It does not cover motor-vehicle air conditioning, and it does not replace a state contractor license.",
        },
        {
          question: "Do I need EPA 608 to buy refrigerant?",
          answer:
            "Yes for most regulated refrigerants. Wholesalers may sell them only to Section 608 certified technicians (or businesses that employ them). Small MVAC cans with self-sealing valves follow Section 609 rules instead.",
        },
        {
          question: "Does EPA 608 expire?",
          answer:
            "No. Once you pass, the certification is valid for life unless it is revoked for a violation. Replacement cards come from the organization that tested you.",
        },
        {
          question: "Can a helper pull gauges without a card?",
          answer:
            "If the work is maintaining, servicing, repairing or disposing of equipment that can release refrigerant, the person doing that work needs to be certified. Holding gauges on a charged system is the classic example.",
        },
        {
          question: "How do I get EPA 608 certification?",
          answer:
            "Pick the type or Universal, pass Core plus that type at 18 of 25 with an EPA-approved organization, and keep the card they issue. EPA does not administer the exam or print the card.",
        },
        {
          question: "How much does EPA 608 certification cost?",
          answer:
            "EPA does not set a national fee. Approved organizations commonly charge somewhere from about $20 to about $150, depending on how many sections you sit and whether a live proctor is included. Ask the organization that will print your card.",
        },
        {
          question: "Is CertReady the ESCO EPA 608 practice test?",
          answer:
            "No. ESCO publishes its own practice exams, including a 2026 bank and a 2018 bank that ESCO says remains available until January 1, 2027. CertReady’s questions are an independent English bank on the same rules.",
        },
      ],
    },
    {
      slug: "universal",
      title: "EPA Universal Certification",
      seoTitle: "EPA Universal Certification — 608 Universal, Core + I, II & III",
      seoDescription:
        "608 universal certification is Core plus Type I, II, and III: 100 questions, 18 of 25 on each section. Universal EPA certification and HVAC EPA universal certification are that card, not car A/C.",
      intro:
        "608 universal certification — also called universal EPA certification, EPA 608 universal certification, or HVAC EPA universal certification — is not a fifth exam. The test is 100 questions, with a separate 72% bar on Core and on each type.",
      markdown: `## What is universal EPA certification?

**608 universal certification** is the same card as **universal EPA certification**, **EPA universal certification**, and **EPA 608 universal certification**: Section 608 **Core + Type I + Type II + Type III**. Shops also call it **608 universal**, a **universal technician certification**, **universal HVAC certification**, or **HVAC EPA universal certification**. There is no fifth booklet. Practice for that card is [epa 608 certification](/exams/epa-608/practice-test): 25 questions a section, 18 correct. A score on that page does not print the card.

You are certified to service:

- Factory-sealed small appliances (refrigerators, window A/C, vending) — Type I
- Field-charged high-pressure equipment (splits, rooftops, walk-ins, racks) — Type II
- Low-pressure centrifugal chillers — Type III

Core still applies to every type: the venting prohibition, recover/recycle/reclaim, cylinders, the sales restriction, and safety.

## What 608 universal does not cover

608 universal does **not** cover motor vehicle A/C. That is [Section 609](/exams/epa-608/guides/who-needs-certification). An EPA universal card does not let you empty a car. A 609 card does not let you recover a rooftop.

A **universal technician certification** is this 608 card, not a separate HVAC license and not a state contractor license. The organization that proctors the exam prints it. EPA approves that organization. EPA does not hand you the card.

If you only ever open one class of equipment, you can sit Core plus that type. Universal is the employment default because shops do not want to track which systems you are allowed to touch. Which single type matches the equipment is [Type 1 vs Type 2 vs Type 3](/exams/epa-608/guides/type-1-vs-type-2).

## How many questions is the EPA 608 universal test?

**100 questions.** Core, Type I, Type II, and Type III are 25 questions each. You need **18 correct on every section**. Core plus one type is 50 questions. Universal is those four sections together, not a fifth 25-question booklet. A 72% average does not save a section you scored 17 on.

The pass line on each block of 25 is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

## How the exam is scored

Each section is 25 multiple-choice questions. You need **18 correct (72%) on each section**, not 72% overall.

| Section | Questions | To pass |
| --- | --- | --- |
| Core | 25 | 18 |
| Type I | 25 | 18 |
| Type II | 25 | 18 |
| Type III | 25 | 18 |
| **Universal total** | **100** | **18 on every section** |

Fail Type III at 17/25 and you still receive Core + I + II if those passed. You retake only Type III. Fail Core and you take home no types from that sitting.

Details: [EPA 608 passing score](/exams/epa-608/guides/passing-score).

## Closed book and proctored

Universal is **closed-book** and **proctored**. Some organizations still offer a Type I-only exam that is open-book and not proctored. That does not apply once you add Type II, Type III or Universal.

You can sit Universal **in a testing center or online with a live proctor**. Online is still a locked-down, ID-checked exam — not an open-tab take-home. See [EPA 608 certification online](/exams/epa-608/guides/certification-online).

EPA does not print the wallet card. An [EPA-approved certifying organization](https://www.epa.gov/section608/section-608-technician-certification-programs) does. Fees are set by the provider.

## What people actually miss on Universal

The failure mode is mixing numbers across types:

- Type I **80% / 90% / 4 in. Hg** is not a Type II vacuum
- Type II leak rates: comfort cooling **10%**, commercial refrigeration **20%**, industrial process **30%** (appliances with 50 lb or more)
- Type II evacuation: 0 / 10 / 15 in. Hg by refrigerant and charge; very-high-pressure is 0
- Type III: **10 psig** leak test, **15 psig** rupture disc, **25 mm Hg absolute** for a major repair, vapor-first charging

Memorize the [study-guide table](/exams/epa-608/study-guide), then drill the weak type. A 90% mock that hid a 60% Type III is how Universal is lost by one section.

## How to prepare on CertReady

1. Core until you can recite dates, 80% cylinder fill, and recover/recycle/reclaim — [Core practice](/exams/epa-608/core)
2. Type I definition and 80/90% — [Type I](/exams/epa-608/type-1)
3. Type II leak rates and evacuation table — [Type II](/exams/epa-608/type-2)
4. Type III vacuum operation — [Type III](/exams/epa-608/type-3)
5. Timed [mock exams](/mock/epa-608) until every category is above 80%

All CertReady questions are original practice material, not the live exam. We are not affiliated with EPA or any certifying organization.`,
      faq: [
        {
          question: "How many questions is the EPA 608 universal test?",
          answer:
            "100. That is 25 Core, 25 Type I, 25 Type II, and 25 Type III. You need 18 correct on every section. Core plus one type is 50 questions. A fail on one section does not erase the sections you passed.",
        },
        {
          question: "What is universal EPA certification?",
          answer:
            "Universal EPA certification is EPA 608 Core plus Type I, Type II, and Type III. It is the same card as EPA universal certification and EPA 608 universal certification. It does not cover motor vehicle air conditioning.",
        },
        {
          question: "What is HVAC EPA universal certification?",
          answer:
            "HVAC EPA universal certification is the Section 608 Universal card: Core and all three types, 100 questions, closed book and proctored. It covers small appliances, high-pressure equipment, and low-pressure chillers. Cars and trucks are Section 609.",
        },
        {
          question: "What is EPA universal certification?",
          answer:
            "EPA universal certification is Section 608 Core plus Type I, Type II, and Type III. That is 100 questions, with 18 of 25 correct on every section, closed book and proctored. Shops also call it 608 universal. It does not cover motor vehicle air conditioning.",
        },
        {
          question: "What is 608 universal?",
          answer:
            "608 universal is the same card as EPA universal certification: Core and all three types. It is not its own exam, and it does not replace Section 609 for cars and trucks.",
        },
        {
          question: "What is 608 universal certification?",
          answer:
            "608 universal certification is Section 608 Core plus Type I, Type II, and Type III. It is the same card as EPA universal certification. The exam is 100 questions, with 18 of 25 correct on every section. It does not cover motor vehicle air conditioning.",
        },
        {
          question: "What is a universal technician certification?",
          answer:
            "On an HVAC job, a universal technician certification means the EPA 608 Universal card. It is Core plus Type I, Type II, and Type III. It is not a state contractor license.",
        },
        {
          question: "What is universal HVAC certification?",
          answer:
            "Universal HVAC certification is the same Section 608 card: Core plus Type I, Type II, and Type III, each at 18 of 25. It covers small appliances, high-pressure equipment, and low-pressure chillers. It does not cover motor-vehicle A/C.",
        },
        {
          question: "Is Universal a separate EPA 608 exam?",
          answer:
            "No. Universal is Core plus Type I, II and III. There is no fifth booklet. You select Universal when you book, and you sit all four sections.",
        },
        {
          question: "Can I add Universal later if I only passed Type II?",
          answer:
            "You keep the sections you passed. Book the missing types (and Core if you do not have it). You do not retake Type II.",
        },
        {
          question: "Does Universal expire?",
          answer:
            "No. Section 608 certification does not expire. Replacement cards come from the organization that tested you, not from EPA or CertReady.",
        },
        {
          question: "Do employers require Universal or just Type II?",
          answer:
            "Type II is enough for splits and rooftops. Most shops still want Universal so you can also recover a refrigerator or work a chiller without a second test day.",
        },
      ],
    },
    {
      slug: "certification-online",
      title: "EPA 608 Certification Online",
      seoTitle: "EPA 608 Certification Online — Proctored Test From Home",
      seoDescription:
        "You can take EPA 608 online with a live proctor through an EPA-approved organization. How online testing works for Core, Type I–III and Universal, what you need at home, and how to practice first.",
      intro:
        "EPA 608 can be taken online. That means a live proctor watching you on camera — not an unsupervised quiz. EPA still does not give the test itself.",
      markdown: `## What “online” actually means

Section 608 exams are administered by **EPA-approved certifying organizations** (ESCO Institute, RSES, Mainstream Engineering, HVAC Excellence and others), not by EPA and not by CertReady.

Online usually means:

- You book with one of those organizations
- You sit at home (or another quiet room) with a webcam, microphone and government ID
- A **live proctor** checks your ID, scans the room, and watches the session
- Core, Type II, Type III and **Universal are closed-book**

Some providers still offer a **Type I-only** exam that is open-book and not proctored. If you are booking Universal, assume closed-book with a proctor. [Universal](/exams/epa-608/guides/universal) is Core + I + II + III.

Confirm current rules, price and software with the organization you book. EPA’s list: [approved technician certification programs](https://www.epa.gov/section608/section-608-technician-certification-programs).

## What you need on test day

Typical online-proctor requirements (providers differ — read their checklist):

- Quiet, private room; no second monitor, notes or phone in reach
- Webcam the proctor can pan around the room
- Government photo ID that matches the name on the booking
- A computer that meets their lock-down browser / app requirements
- Stable internet — a drop can void the sitting

You cannot open CertReady, a P/T chart, or your notes during a closed-book section. Practice here **before** you book, not during.

## Online vs in-person

| | Online with live proctor | Testing center |
| --- | --- | --- |
| Same exam | Yes — same sections, same 72% bar | Yes |
| Closed book | Yes for Core / II / III / Universal | Yes |
| Schedule | Often evenings and weekends | Center hours |
| Travel | None | Drive to a site |
| Failure mode | Room scan, ID, tech issues | Parking and wait time |

The passing score does not change because you are at home: **18 of 25 on each section**. See the [passing score guide](/exams/epa-608/guides/passing-score).

## Cost and the card

EPA does not set a national fee. Providers commonly charge on the order of **$20–$150** depending on how many sections you sit and whether you test online or in person. The **wallet card comes from that organization**. It does not expire. Lost-card replacements are also from them.

CertReady is free practice. We do not sell the official exam, and a completed mock here is not a certification.

## Who this is for

- Apprentices and helpers who need the card before a wholesaler will sell refrigerant — [EPA Section 608 certification](/exams/epa-608/guides/who-needs-certification)
- Residential techs booking [Universal](/exams/epa-608/guides/universal) on a weekend
- Anyone who cannot get to a testing center during work hours

If you only service cars, you need **Section 609**, which is a different online/in-person program. If you need the sitting in Spanish, confirm that with the organization before you pay — see [EPA 608 in Spanish](/exams/epa-608/guides/spanish).

## Practice first, then book

1. Drill [Core](/exams/epa-608/core), [Type I](/exams/epa-608/type-1), [Type II](/exams/epa-608/type-2) and [Type III](/exams/epa-608/type-3) until each is above 80%
2. Sit a timed [mock exam](/mock/epa-608) (25 questions / 30 minutes)
3. Read the [study guide numbers](/exams/epa-608/study-guide)
4. Book with an EPA-approved organization when category scores are consistently high

All questions on CertReady are original study material, not live exam items.`,
      faq: [
        {
          question: "Can I take EPA 608 online from home?",
          answer:
            "Yes, through many EPA-approved organizations that offer live online proctoring. Core, Type II, Type III and Universal are closed-book. Some Type I-only exams are still unproctored — check the provider.",
        },
        {
          question: "Does EPA itself offer an online 608 test?",
          answer:
            "No. EPA approves certifying organizations. Those organizations give the exam, take the fee and print the card.",
        },
        {
          question: "Is the online exam easier?",
          answer:
            "No. Same question counts, same 72% per section, same closed-book rule for Universal. The only difference is where you sit.",
        },
        {
          question: "Is CertReady the official online exam?",
          answer:
            "No. CertReady is independent practice. Passing a mock here does not certify you. Book the live exam with an EPA-approved program.",
        },
        {
          question: "Can I take the online EPA 608 exam in Spanish?",
          answer:
            "Some EPA-approved organizations offer the scored exam in Spanish, and ESCO publishes Spanish practice exams. Others are English only. Confirm the language with the provider you book. CertReady’s practice bank is English. Details: the EPA 608 in Spanish guide.",
        },
      ],
    },
    {
      slug: "spanish",
      title: "EPA 608 in Spanish",
      seoTitle: "EPA 608 in Spanish — Exam Language, ESCO Practice, and What Stays the Same",
      seoDescription:
        "Some EPA-approved organizations offer the 608 exam in Spanish, and ESCO publishes Spanish practice exams. The 72% score and the type rules do not change. CertReady’s bank is English.",
      intro:
        "Spanish is a language option some certifying organizations offer. It is not a different certification. Core, Type I, Type II, Type III, and Universal use the same rules in either language.",
      markdown: `## Who decides the language

EPA does not sit you for the test and does not print the card. An **EPA-approved certifying organization** does (ESCO, RSES, Mainstream, HVAC Excellence, and others).

That organization decides whether your sitting is offered in Spanish. ESCO publishes **Spanish practice exams** for Core and for Type I, Type II, and Type III, next to the English set. A Spanish practice exam on a provider’s site is not proof that the sitting you booked is in Spanish. Ask before you pay.

[Taking the exam online](/exams/epa-608/guides/certification-online) does not change this. A live proctor can run a Spanish form or an English form. The room rules — ID, webcam, closed book for Universal — stay.

## What does not change

| Rule | Either language |
| --- | --- |
| Questions per section | **25** |
| To pass | **18 correct (72%)** on that section |
| Universal | Core + Type I + Type II + Type III, each at 72% |
| Type I | Factory-sealed, **5 lb or less** |
| Type II | High-pressure equipment that is not a small appliance |
| Type III | Low-pressure chillers |
| Card | Does **not** expire |

The numbers people miss are the same in Spanish: Type I recovery **90%** with a working compressor and **80%** with a dead one, Type II leak rates **10% / 20% / 30%**, Type III evacuation **25 mm Hg absolute**. Mixing those across types fails a section at 17 whether the booklet is in Spanish or English.

Full comparison: [Type 1 vs Type 2 vs Type 3](/exams/epa-608/guides/type-1-vs-type-2). Scoring: [passing score](/exams/epa-608/guides/passing-score). Who must hold the card: [EPA Section 608](/exams/epa-608/guides/who-needs-certification).

Section **609** (car and truck A/C) is still a different exam. A Spanish 608 card does not cover motor-vehicle refrigerant work.

## CertReady’s practice is English

The questions, explanations, and timed mocks on this site are **English**. Use them if you can read the items. If you need to drill in Spanish, use the Spanish practice exam from the organization that will print your card, and use the [study-guide table](/exams/epa-608/study-guide) for the numbers.

We do not publish a translated copy of the live exam, and we are not ESCO. Their Spanish practice set is theirs. Ours is an independent English bank:

- [Free EPA 608 practice test](/exams/epa-608/practice-test)
- [Core](/exams/epa-608/core) · [Type I](/exams/epa-608/type-1) · [Type II](/exams/epa-608/type-2) · [Type III](/exams/epa-608/type-3)
- [Universal](/exams/epa-608/guides/universal) · [timed mock](/mock/epa-608)

Study until each section is above 80% here or on the provider’s Spanish practice, then book the language you will actually test in.`,
      faq: [
        {
          question: "Is the EPA 608 test offered in Spanish?",
          answer:
            "Sometimes. EPA-approved organizations choose the language. ESCO publishes Spanish practice exams for Core and each type. Confirm that the sitting you paid for is in Spanish before test day.",
        },
        {
          question: "Is CertReady’s EPA 608 practice test in Spanish?",
          answer:
            "No. The CertReady bank, explanations, and mocks are English. For a Spanish drill, use the practice exam from the organization that will give you the card.",
        },
        {
          question: "Does the passing score change in Spanish?",
          answer:
            "No. You still need 18 of 25 correct (72%) on each section. Universal is still four separate scores, not an average.",
        },
        {
          question: "Is Universal a different test in Spanish?",
          answer:
            "No. Universal is still Core plus Type I, Type II, and Type III. The language of the booklet does not add a fifth section.",
        },
      ],
    },
  ],
};

export const EPA_608_PRACTICE_FAQ = [
  {
    question: "What is an EPA 608 practice test?",
    answer:
      "An EPA 608 practice test is original questions for the proctored Section 608 exam. Each section is 25 questions, and 18 correct passes it. You can miss 7. A score on this page does not print the card.",
  },
  {
    question: "What is EPA 608 certification?",
    answer:
      "EPA 608 certification is the Section 608 card: Core plus each type you pass, every section at 18 of 25. Universal is Core plus Type I, Type II, and Type III. The card does not expire, and this practice test does not print it.",
  },
  {
    question: "epa 608 certification",
    answer:
      "epa 608 certification is the Section 608 card an EPA-approved organization prints: Core plus each type you pass, 18 of 25 on every section. Universal is four sections, 100 questions. The card does not expire. A score on this page does not print it.",
  },
  {
    question: "How many questions are on each EPA 608 section?",
    answer:
      "25 multiple-choice questions. 18 correct is the pass. 17 fails that section even if another section was perfect. Universal is four separate scores, not an average.",
  },
  {
    question: "Is there a free EPA 608 practice test PDF?",
    answer:
      "No. This site does not publish a PDF of the live exam or an answer key. The free questions are on this page, each with an explanation.",
  },
  {
    question: "epa 608 practice test type 3",
    answer:
      "An EPA 608 practice test Type 3 is the low-pressure section: 25 questions, and 18 correct passes it. Stay at or below 10 psig on a leak test, the rupture disc opens at 15 psig, and a major repair is evacuated to 25 mm Hg absolute. A score on this page does not print the card.",
  },
  {
    question: "608 certification practice test",
    answer:
      "A 608 certification practice test is a drill for the Section 608 card: 25 questions per section, and 18 correct passes. A Type II card is Core plus Type II, 50 questions, 18 of 25 on each. Universal is four sections, 100 questions. A score on this page does not print the card.",
  },
  {
    question: "practice 608 epa test",
    answer:
      "A practice 608 epa test is this page: 25 questions a section, and 18 correct passes. You can miss 7. The buttons under Quick answers start a set. A score here does not print the card.",
  },
  {
    question: "608 practice exams",
    answer:
      "608 practice exams are the sets on this page: 25 questions each, and 18 correct passes. You can miss 7. A 608 practice exam is one of those sets. A score here does not print the card.",
  },
  {
    question: "608 epa certification practice test",
    answer:
      "A 608 epa certification practice test is this page: 25 questions a section, and 18 correct passes. You can miss 7. 17 of 25 fails that section. A score here does not print the card.",
  },
  {
    question: "608 practice test",
    answer:
      "A 608 practice test is this page: 25 questions a section, and 18 correct passes. You can miss 7. 17 of 25 fails that section. A score here does not print the card.",
  },
  {
    question: "608 epa practice test",
    answer:
      "A 608 epa practice test is this page: 25 questions a section, and 18 correct passes. You can miss 7. 17 of 25 fails that section. A score here does not print the card.",
  },
  {
    question: "epa 608 practice exam",
    answer:
      "An epa 608 practice exam is this page: 25 questions a section, and 18 correct passes. You can miss 7. 17 of 25 fails that section. A score here does not print the card.",
  },
  {
    question: "free epa 608 practice test",
    answer:
      "A free epa 608 practice test is this page: 25 questions a section, and 18 correct passes. You can miss 7. The free questions need no card and no account. A score here does not print the card.",
  },
  {
    question: "epa 608 practice questions",
    answer:
      "epa 608 practice questions are the sets on this page: 25 questions a section, and 18 correct passes. You can miss 7. They are original questions, not the live exam. A score here does not print the card.",
  },
  {
    question: "epa 608 free practice test",
    answer:
      "An epa 608 free practice test is this page: 25 questions a section, and 18 correct passes. You can miss 7. The free questions need no card and no account. A score here does not print the card.",
  },
  {
    question: "epa 608 test",
    answer:
      "An epa 608 test is the proctored Section 608 exam: 25 questions a section, and 18 correct passes. You can miss 7. This page is the practice for that test. A score here does not print the card.",
  },
  {
    question: "epa practice test",
    answer:
      "An epa practice test on this page is the Section 608 drill: 25 questions a section, and 18 correct passes. You can miss 7. Motor-vehicle air conditioning is Section 609, a different test. A score here does not print the card.",
  },
  {
    question: "608 epa practice exam",
    answer:
      "A 608 epa practice exam is this page: 25 questions a section, and 18 correct passes. You can miss 7. 17 of 25 fails that section. A score here does not print the card.",
  },
  {
    question: "epa practice test 608",
    answer:
      "An epa practice test 608 is this page: 25 questions a section, and 18 correct passes. You can miss 7. 17 of 25 fails that section. A score here does not print the card.",
  },
  {
    question: "practice epa 608 test",
    answer:
      "A practice epa 608 test is this page: 25 questions a section, and 18 correct passes. You can miss 7. 17 of 25 fails that section. A score here does not print the card.",
  },
  {
    question: "epa 608 test practice",
    answer:
      "epa 608 test practice is this page: 25 questions a section, and 18 correct passes. You can miss 7. 17 of 25 fails that section. A score here does not print the card.",
  },
];

export const EPA_608_PRACTICE_COPY = `## EPA 608 practice test

An **EPA 608 practice test** is a drill for the proctored Section 608 exam, not the exam itself. Each section on the real sitting is **25** multiple-choice questions. **18 correct** passes that section. You can miss **7**. **17 of 25** fails it, even when the other sections are perfect. Universal is four separate scores, not an average.

The questions under this heading are original. They are not ESCO’s 2026 bank, not the 2018 bank, and not a PDF of the live form. A score here does not print the card. The organization that proctors you does.

What that sitting covers:

- **Core.** Chlorine in CFCs and HCFCs destroys ozone. Recover, recycle, and reclaim are three different jobs. A recovery cylinder stops at **80%** of its water capacity. Oxygen is never the gas you use to pressurize a system.
- **Type I.** Factory-sealed appliances with **5 lb or less**. With a working compressor, recover **90%** of the charge or pull **4 in. Hg**. With a compressor that will not run, recover **80%**.
- **Type II.** High-pressure equipment that is not a small appliance: splits, rooftops, walk-ins, racks. Once the charge is **50 lb** or more, the annual leak-rate thresholds are comfort cooling **10%**, commercial refrigeration **20%**, and industrial process refrigeration **30%**.
- **Type III.** Low-pressure chillers. Before a major repair, evacuate to **25 mm Hg absolute** when the recovery equipment was made after November 15, 1993. Do not leak-test above **10 psig**. The rupture disc opens at **15 psig**.

Start ten Core questions at [practice by section](/practice/epa-608/run?mode=CATEGORY&category=core&count=10). The line on test day is the [EPA 608 passing score](/exams/epa-608/guides/passing-score). Which machine is which type is [what is the definition of a Type II appliance](/exams/epa-608/guides/type-1-vs-type-2).

### Four EPA 608 practice questions

**1. A recovery cylinder used for Section 608 refrigerant may be filled to what fraction of its water capacity?**

- A. 100%, so nothing is wasted
- B. 80%
- C. 50%
- D. There is no fill limit if the cylinder is gray and yellow

**Answer: B.** Stop at **80%**. The rest of the cylinder is vapor space. A liquid-full cylinder can vent through the relief device when the shop warms up. The gray-and-yellow paint does not raise the limit.

**2. A household refrigerator compressor is running. The Type I recovery requirement is at least:**

- A. 80% of the charge
- B. 90% of the charge, or 4 in. Hg vacuum
- C. 25 mm Hg absolute
- D. 10 psig

**Answer: B.** A running compressor on a small appliance is the **90%** path (or **4 in. Hg**). **80%** is the path when the compressor will not run. **25 mm Hg absolute** and the **10 psig** leak-test cap are Type III numbers. Using them on a refrigerator is how a Type I section dies at 17.

**3. An 80-pound comfort-cooling rooftop is leaking. Which annual leak rate requires repair?**

- A. 10%
- B. 20%
- C. 30%
- D. No threshold applies under 200 lb

**Answer: A.** Comfort cooling is **10%** once the charge is **50 lb** or more. Eighty pounds clears that floor. **20%** is commercial refrigeration. **30%** is industrial process refrigeration. The category follows how the machine is used, not the brand on the curb.

**4. You score 20 on Core, 18 on Type I, 17 on Type II, and 25 on Type III. Which statement is true?**

- A. The average is above 18, so the sitting is Universal
- B. Type II failed. Core, Type I, and Type III stand. Universal waits on a Type II retake
- C. 17 is passing because it is more than half of 25
- D. Core failed, so none of the type scores count

**Answer: B.** The line is **18** on each section. 20, 18, and 25 pass. **17** fails Type II. The four scores are not averaged, and a perfect Type III does not lend a point to Type II. Core passed, so the types that passed can be awarded. Universal is all four at 18. The table is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

## practice 608 epa test

A **practice 608 epa test** is the set on this page: **25** questions in a section, and **18 correct** passes it. You can miss **7**. The buttons under Quick answers start a set. A score here does not print the card.

Core, Type I, Type II, and Type III stay four separate scores. Universal is all four. This site does not publish a PDF of the live form.

The vacuum before a major repair, with recovery equipment made after November 15, 1993:

| Appliance | Charge | Level |
| --- | --- | --- |
| R-22 | Under 200 lb | **0 in. Hg** |
| R-22 | 200 lb or more | **10 in. Hg** |
| Other high-pressure, such as R-410A | 200 lb or more | **15 in. Hg** |
| Very high pressure (R-13, R-23, R-503) | Any charge | **0 in. Hg** |

A system-dependent recovery bag is for an appliance with **15 lb or less**. A 40 lb split needs self-contained equipment. The line on test day is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four practice 608 epa test questions

**1. A 220 lb R-22 rooftop needs a compressor change. The recovery machine was built in 2019. What vacuum is required before you open it?**

- A. 0 in. Hg
- B. 4 in. Hg
- C. 10 in. Hg
- D. 15 in. Hg

**Answer: C.** R-22 at **200 lb or more**, with equipment made after November 15, 1993, is **10 in. Hg**. **0 in. Hg** is R-22 under 200 lb. **15 in. Hg** is a different high-pressure refrigerant, such as R-410A, at 200 lb or more. **4 in. Hg** is a Type I small-appliance number.

**2. A 250 lb R-410A rack uses that same 2019 recovery machine before a major repair. How far do you pull it?**

- A. 0 in. Hg
- B. 10 in. Hg
- C. 15 in. Hg
- D. 25 mm Hg absolute

**Answer: C.** R-410A is high-pressure and it is not R-22. At **200 lb or more**, post-1993 equipment, the level is **15 in. Hg**. **10 in. Hg** is the R-22 number at that charge. **25 mm Hg absolute** is a low-pressure chiller.

**3. A 180 lb R-22 packaged unit, same era of recovery equipment, is opened for a major repair. Which level applies?**

- A. 0 in. Hg
- B. 10 in. Hg
- C. 15 in. Hg
- D. 25 mm Hg absolute

**Answer: A.** R-22 under **200 lb** is **0 in. Hg**. Crossing 200 lb is what moves an R-22 job to **10 in. Hg**. A 2019 recovery machine does not deepen an under-200-pound R-22 system to 10.

**4. A system-dependent recovery bag is handed to you for a 40 lb field-charged split. What is wrong?**

- A. Nothing. A bag is legal on any split under 50 lb
- B. System-dependent recovery is only for an appliance with 15 lb or less. This split needs self-contained equipment
- C. The bag is legal once the refrigerant is R-410A
- D. A 40 lb split is Type I, so the 90% rule replaces the bag limit

**Answer: B.** Passive, system-dependent recovery stops at **15 lb**. A 40 lb field-charged split is over that line, and it is Type II, so the recovery machine has to be self-contained. The refrigerant does not move the 15 lb line.

## 608 practice exams

**608 practice exams** are the sets on this page. Each one is **25** questions, and **18 correct** passes it. You can miss **7**. A **608 practice exam** is one of those sets, sat one section at a time. **17 of 25** fails that section. A score here does not print the card.

| Exam | What it drills | Questions | Pass |
| --- | --- | --- | --- |
| Core | Ozone, the venting rule, recovery, shipping | 25 | 18 |
| Type I | Factory-sealed appliances with 5 lb or less | 25 | 18 |
| Type II | High-pressure equipment that is not a small appliance | 25 | 18 |
| Type III | Low-pressure chillers | 25 | 18 |

Universal is all four of those exams, and each score stands alone. There is no average. The buttons under Quick answers start a set. The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four 608 practice exams questions

**1. A coworker hands you a green oxygen cylinder to pressurize a split for a leak test. What should you use instead?**

- A. The oxygen cylinder, cracked open slowly
- B. Dry nitrogen, on a regulator that has a relief valve
- C. Compressed shop air
- D. Acetylene, because the flame finds the leak

**Answer: B.** Dry nitrogen is inert and it is dry. Oxygen or compressed air can react with refrigerant oil under pressure. Acetylene is a fuel gas, not a test gas. Do not exceed the low-side test pressure on the nameplate.

**2. A system uses R-407C. The cylinder is upright and only the vapor valve is open. What is wrong with charging it that way?**

- A. Nothing. Vapor charging protects the compressor
- B. R-407C is a zeotropic blend. Vapor from the cylinder fractionates it. Charge liquid, metered into the suction line
- C. R-407C has to be mixed with R-22 before it will leave the cylinder
- D. The blend can only be charged into the discharge line

**Answer: B.** The components boil at different temperatures. Vapor leaving the cylinder is richer in the more volatile part, so the blend left behind is no longer R-407C. Charge as liquid and meter it into the suction side so a slug of liquid does not reach the compressor.

**3. The owner of a 120 lb supermarket rack asks how long to keep leak-repair invoices and the verification tests. What is the minimum?**

- A. 1 year
- B. 3 years
- C. 10 years
- D. Only until the next seasonal inspection

**Answer: B.** The charge is over **50 lb**, so the owner keeps refrigerant additions, leak inspections, repairs, and verification tests for at least **3 years**. A technician’s invoices for refrigerant added follow the same three-year clock.

**4. After you recover a household refrigerator, a solderless piercing valve is still clamped on the process tube. What should happen to that valve?**

- A. Leave it. A piercing valve is a permanent service port
- B. Take it off after the job, or braze in a permanent fitting. The gasket leaks over time
- C. A Schrader cap makes it legal to leave in place
- D. It has to stay, and only on the discharge line

**Answer: B.** A solderless piercing valve is for the service call. The seal dries out and leaks. Remove it when you are done, or replace it with a brazed access fitting. A cap does not fix the gasket.

## 608 epa certification practice test

A **608 epa certification practice test** is the set on this page: **25** questions in a section, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section even when the others are perfect. The buttons under Quick answers start a set. A score here does not print the card.

The card those questions prepare you to sit is Core plus each type you pass, **18 of 25** on every section. Universal is four sections, **100** questions, and the scores are not averaged. Core, Type II, Type III, and Universal are closed book and proctored. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What you sit | Questions | Pass |
| --- | --- | --- |
| One type (Core + that type) | 50 | 18 of 25 on each |
| Universal (Core + Type I + Type II + Type III) | 100 | 18 of 25 on each |

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score). The employment default is [universal 608](/exams/epa-608/guides/universal).

### Four 608 epa certification practice test questions

**1. A lead says the certification deadline and the CFC venting ban are the same day. By which date did technicians have to hold Section 608 certification?**

- A. July 1, 1992
- B. November 15, 1993
- C. November 14, 1994
- D. November 15, 1995

**Answer: C.** Technicians had to be certified by **November 14, 1994**. CFC and HCFC venting was banned on **July 1, 1992**. **November 15, 1993** is the recovery-equipment date that sets evacuation levels. **November 15, 1995** is when the venting ban reached HFCs.

**2. Intentional venting of an HFC such as R-134a during service has been prohibited since:**

- A. July 1, 1992
- B. November 15, 1993
- C. November 14, 1994
- D. November 15, 1995

**Answer: D.** The CFC and HCFC venting ban is **July 1, 1992**. The ban was extended to HFC substitutes on **November 15, 1995**. A zero ozone-depletion potential does not make venting legal. De minimis releases while you are actually recovering are the narrow exception, not a reason to dump a charge.

**3. A 90 lb comfort-cooling rooftop was repaired after a 15% annual leak rate, and the unit is back at normal temperatures. When is the follow-up verification test due?**

- A. Within 10 days of returning to normal operation
- B. Within 3 years, which is also the recordkeeping clock
- C. Only if the charge is under 50 lb
- D. Never. The initial verification is the only test

**Answer: A.** The repair itself is due within **30 days**. After the unit is back to normal operation, the follow-up verification test is due within **10 days**. Records of the repair and the tests are kept **3 years**. A 90 lb comfort-cooling unit is over the **50 lb** floor, and **15%** is over the **10%** comfort-cooling line, so the leak-rate rule applies.

**4. A 160 lb R-410A rooftop uses recovery equipment made in 2019. What vacuum is required before you open it for a major repair?**

- A. 0 in. Hg
- B. 10 in. Hg
- C. 15 in. Hg
- D. 25 mm Hg absolute

**Answer: A.** R-410A is high-pressure and it is not R-22. Under **200 lb**, with equipment made after November 15, 1993, the level is **0 in. Hg**. **15 in. Hg** is that same refrigerant at **200 lb or more**. **10 in. Hg** is R-22 at 200 lb or more. **25 mm Hg absolute** is a low-pressure chiller.

## 608 practice test

A **608 practice test** is the set on this page: **25** questions in a section, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section even when the others are perfect. The buttons under Quick answers start a set. A score here does not print the card.

The short name is the same drill as an EPA 608 practice test. Core, Type I, Type II, and Type III stay four separate scores. Universal is all four, not an average. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What people call it | What you sit | Pass |
| --- | --- | --- |
| 608 practice test | One section on this page | 18 of 25 |
| Type II card | Core + Type II | 18 of 25 on each |
| Universal | Core + Type I + Type II + Type III | 18 of 25 on each |

Three rules still show up under that short name. A disposable cylinder is not a recovery tank: recover what is left to **0 psig** before it is scrapped, and do not refill it. Virgin R-22 production and import ended **January 1, 2020**; the charge in an existing rooftop still has to be recovered, and reclaimed R-22 can still service that equipment. R-410A uses **POE** oil. Mineral oil from an R-22 drum does not mix with it.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four 608 practice test questions

**1. A 25 lb disposable cylinder of R-410A still reads 30 psig after the install. What has to happen before it goes to scrap?**

- A. Refill it once, then scrap it
- B. Recover the remaining refrigerant until the cylinder is at 0 psig. Do not refill it, and do not use it as a recovery tank
- C. Paint it gray and yellow and store recovered gas in it
- D. Vent the rest, because a disposable cylinder is under 25 lb

**Answer: B.** A disposable cylinder ships virgin refrigerant and is not refilled. Recover whatever is left until the gauge reads **0 psig**, then the metal can be scrapped. Recovered refrigerant belongs in a DOT-approved recovery cylinder, gray body and yellow top. A small leftover charge is not a reason to vent.

**2. A lead says R-22 was phased out on January 1, 2020, so you can cut the line on a charged rooftop and let it go. What is true?**

- A. The phaseout ended the venting ban for R-22
- B. Virgin production and import ended. The charge still has to be recovered. Reclaimed R-22 can still service existing equipment
- C. R-22 became legal to vent because its ozone depletion potential is lower than R-12
- D. Only chillers kept the recovery rule after 2020

**Answer: B.** **January 1, 2020** ended production and import of virgin R-22. It did not end the venting ban. Recover the charge. Reclaimed or previously produced R-22 can still be used in existing equipment. A rooftop is not exempt because it is not a chiller.

**3. The shop recovery machine was built in March 1994 and has no label from an EPA-approved testing organization. May you use it on a split system?**

- A. Yes. Only machines built after 2010 need a label
- B. No. Recovery equipment manufactured after November 15, 1993 must be certified
- C. Yes, if the refrigerant is an HFC with zero ozone depletion potential
- D. Yes. Certification applies only to Type III machines

**Answer: B.** Equipment manufactured after **November 15, 1993** has to be certified by an EPA-approved testing organization. A March 1994 machine with no label does not clear that line. The refrigerant and the certification type do not waive it.

**4. A tech tops off an R-410A compressor with mineral oil from the R-22 van stock. What is wrong?**

- A. Nothing. All refrigerant oils mix
- B. R-410A uses POE oil. Mineral oil does not mix with it and will log in the evaporator
- C. Mineral oil is required because POE oil attacks R-410A
- D. The oil type matters only on low-pressure chillers

**Answer: B.** HFC refrigerants such as R-410A and R-134a use **polyolester (POE)** oil. Mineral oil is the oil for many CFC and HCFC systems, including a lot of R-22 equipment, and it does not circulate with R-410A. POE also absorbs moisture, so a container left open is wet oil.

## 608 epa practice test

A **608 epa practice test** is the set on this page: **25** questions in a section, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section even when the others are perfect. The buttons under Quick answers start a set. A score here does not print the card.

The word order is the same drill as an EPA 608 practice test. Core, Type I, Type II, and Type III stay four separate scores. Universal is all four, not an average. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What people call it | What you sit | Pass |
| --- | --- | --- |
| 608 epa practice test | One section on this page | 18 of 25 |
| Type II card | Core + Type II | 18 of 25 on each |
| Universal | Core + Type I + Type II + Type III | 18 of 25 on each |

Three rules still show up under that word order. A field-charged appliance is never Type I, even when the charge is under **5 lb**. Mixed refrigerant from two machines does not go back into either system; it goes to reclaim. A low-pressure chiller is charged **vapor first** until the tubes are above freezing, then liquid.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four 608 epa practice test questions

**1. A reach-in holds 4 lb of R-404A. The tech treats it as Type I because the charge is under 5 lb. The data plate says the unit was charged in the field. What is wrong?**

- A. Nothing. Under 5 lb is always Type I
- B. Field-charged equipment is never a small appliance. Opening it is Type II
- C. R-404A makes every appliance Type III
- D. Under 5 lb the venting ban does not apply

**Answer: B.** A small appliance was manufactured, charged, and hermetically sealed in a factory with **5 lb or less**. A field charge fails that definition even at 4 lb. Type II is the card for that reach-in. The venting ban still applies.

**2. Two recovery jobs, one R-22 and one R-410A, were pulled into the same cylinder to save a trip. What happens to that refrigerant?**

- A. It can go back into the R-22 system after a filter-drier
- B. It is mixed. It does not go back into either system. It goes to reclaim
- C. It can go into the R-410A system because R-410A runs at higher pressure
- D. Mixing is allowed under 15 lb

**Answer: B.** Recovered refrigerant stays identified by type. A mixed cylinder is not R-22 and not R-410A. Reclaim is the path. A filter-drier does not unmix two refrigerants, and the 15 lb line is about recovery equipment, not about mixing.

**3. An R-123 chiller is ready to charge. Tube water is circulating, and the saturation temperature is still 28°F. What has to happen first?**

- A. Charge liquid immediately so the tubes fill faster
- B. Charge vapor until the saturation temperature is above freezing, then add liquid
- C. Pull 25 mm Hg absolute and then open the liquid valve
- D. Raise the shell to 15 psig with nitrogen and then charge liquid

**Answer: B.** Liquid flashed into a deep vacuum boils and can freeze the water in the tubes. Charge **vapor first** until the saturation temperature is above **32°F**, then liquid. **25 mm Hg absolute** is the evacuation level before a major repair, not a charging step. **15 psig** is the rupture-disc setting, not a charge pressure.

**4. Recovery is finished and the gauges still read 4 psig. The tech cracks a fitting to “see if it is empty.” What is wrong?**

- A. Nothing. 4 psig is close enough to open the system
- B. Recover to the required level before opening. Cracking a fitting at 4 psig vents refrigerant
- C. 4 psig is legal to vent if the refrigerant is an HFC
- D. Opening is allowed once the recovery cylinder is warm

**Answer: B.** Opening a system that still holds pressure releases refrigerant. Finish recovery to the level that appliance requires, then open it. An HFC is still illegal to vent. A warm cylinder does not mean the appliance is empty.

## epa 608 practice exam

An **epa 608 practice exam** is the set on this page: **25** questions in a section, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section even when the others are perfect. The buttons under Quick answers start a set. A score here does not print the card.

The exam wording is the same drill as an EPA 608 practice test. Core, Type I, Type II, and Type III stay four separate scores. Universal is all four, not an average. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What people call it | What you sit | Pass |
| --- | --- | --- |
| epa 608 practice exam | One section on this page | 18 of 25 |
| Type II card | Core + Type II | 18 of 25 on each |
| Universal | Core + Type I + Type II + Type III | 18 of 25 on each |

Three rules still show up on that exam wording. A jug of R-410A is sold to a Section 608 card, not to a driver’s license. A car air conditioner is Section 609, even when the charge is under 5 lb. A 40 lb walk-in is under the 50 lb leak-rate floor, and the venting ban still applies. A refrigerator going to scrap still has to be recovered, including when the compressor will not run.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four epa 608 practice exam questions

**1. A counter clerk sells a 25 lb jug of R-410A to a buyer who shows only a driver’s license. What is wrong?**

- A. Nothing. R-410A has no ozone depletion potential, so anyone may buy it
- B. Most HFC refrigerant, including R-410A, is sold to a Section 608 certified technician. A driver’s license is not that card
- C. The sale is legal if the jug is under 30 lb
- D. Only CFC refrigerant is restricted. HFCs are unrestricted

**Answer: B.** Since 2018 the sales restriction covers most HFC refrigerants as well as CFCs and HCFCs. R-410A is an HFC. The buyer needs the Section 608 card. Small cans of motor-vehicle refrigerant follow Section 609, not this counter sale. A practice score does not lift the restriction.

**2. A tech who holds only Type I is asked to recover the refrigerant from a car air conditioner. The charge is 1.5 lb. What is true?**

- A. Type I covers it, because 1.5 lb is under 5 lb
- B. A car air conditioner is Section 609. Type I does not cover it
- C. Any 608 card covers a car, because the refrigerant is the same
- D. Recovery is optional under 2 lb

**Answer: B.** Section 608 Type I is a factory-sealed stationary appliance with 5 lb or less. A motor vehicle air conditioner is Section 609, including a small charge. The 5 lb line does not move a car onto a Type I card.

**3. A 40 lb walk-in cooler lost 8 lb of charge in a year. The owner says the leak-rate table does not apply, so the rest of the charge can be vented during the repair. What is true?**

- A. Both halves are right. Under 50 lb there is no leak rule and no venting ban
- B. The leak-rate table starts at 50 lb, so this 40 lb box is under that floor. Venting the remaining charge is still illegal
- C. 8 of 40 is 20%, so the commercial leak rate already requires a repair, and venting is allowed after the repair
- D. Walk-ins are exempt from recovery

**Answer: B.** The annual leak-rate thresholds apply once the full charge is **50 lb or more**. A 40 lb appliance is under that floor. The venting prohibition does not have that floor. Recover the remaining charge. Do not vent it to finish the job faster.

**4. A shop is scrapping a household refrigerator. The compressor is seized, and a helper wants to cut the process tube and let the charge go because the cabinet is already trash. What has to happen first?**

- A. Nothing. Scrap appliances are exempt from recovery
- B. Recover the refrigerant. A seized compressor does not make venting legal. With the compressor down, Type I recovery is 80% of the charge
- C. Recover 90%, the same path as a running compressor
- D. Vent it if the charge is under 5 lb

**Answer: B.** Refrigerant is recovered before a small appliance is scrapped. A dead compressor changes the recovery percentage. It does not cancel recovery. On a small appliance with a compressor that will not run, recover **80%** of the charge. **90%**, or **4 in. Hg**, is the path when the compressor runs. Under **5 lb** is the Type I size line. It is not a venting exemption.

## free epa 608 practice test

A **free epa 608 practice test** is the set on this page. The free questions need no card and no account. Each section is **25** questions, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section. A score here does not print the card.

Free means the questions on this page, each with an explanation. It does not mean a PDF of the live form, and it does not mean an official bank. Core, Type I, Type II, and Type III stay four separate scores. The buttons under Quick answers start a free set. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What you start | What it costs | Pass |
| --- | --- | --- |
| free epa 608 practice test | The free questions on this page | 18 of 25 |
| One section on the proctored exam | The provider’s fee | 18 of 25 |
| Universal | Four sections, 100 questions | 18 of 25 on each |

Four rules still show up on a free set. A recovery cylinder past its hydrostatic test date does not get filled. A 12 lb appliance can use system-dependent recovery only because that path stops at **15 lb**, and a 12 lb unit is still Type II if it was charged in the field. Recovery that pulls only vapor leaves the liquid in the receiver. On a low-pressure chiller, air rushing in when you open a fitting means the low side was in a vacuum.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four free epa 608 practice test questions

**1. The recovery cylinder’s hydrostatic test date was last month. The tech wants to fill it to 80% for today’s job because the paint still looks fine. What is true?**

- A. An 80% fill is legal on any cylinder that holds pressure
- B. A recovery cylinder past its hydrostatic test date is not filled. The date, not the paint, decides
- C. The date matters only above 50 lb of refrigerant
- D. A gray-and-yellow cylinder never needs a retest

**Answer: B.** Recovery cylinders are DOT containers. Once the hydrostatic test date has passed, the cylinder is not filled, even to **80%**. Paint does not extend the date. The 50 lb line is the leak-rate floor, not a cylinder rule.

**2. A 12 lb packaged unit is recovered with a system-dependent bag. The data plate says the unit was charged in the field. Which statement is true?**

- A. System-dependent recovery is illegal above 5 lb
- B. System-dependent recovery stops at 15 lb, so 12 lb can use that path. Opening a field-charged unit is still Type II
- C. Under 15 lb the unit is Type I, so any card can open it
- D. A recovery bag is required on every appliance under 50 lb

**Answer: B.** Passive, system-dependent recovery is limited to appliances with **15 lb or less**. Twelve pounds is under that line. The Type I line is different: factory-sealed, **5 lb or less**. A field charge fails the small-appliance definition, so the card is Type II. The recovery method does not change the card.

**3. Recovery on a rooftop is slow. The tech is pulling only vapor from the suction line, and the receiver still holds liquid. What should change?**

- A. Keep pulling vapor. Liquid recovery is illegal on R-410A
- B. Recover the liquid first, then finish with vapor
- C. Heat the receiver with a torch so the liquid boils faster
- D. Vent the receiver until the gauge reads 0 psig, then recover vapor

**Answer: B.** Liquid is most of the charge. Pulling only vapor leaves that liquid in the receiver and makes the job crawl. Recover liquid first, then vapor. A torch on a receiver is not a recovery method, and venting is illegal.

**4. An idle R-123 chiller is opened at a fitting, and air rushes in. What does that tell you?**

- A. The machine is overcharged and the relief valve is stuck
- B. The low side was in a vacuum. Air leaks in, which is why a purge unit exists
- C. R-123 is stored above 15 psig, so the sound is refrigerant leaving
- D. Air rushing in means the rupture disc has already opened

**Answer: B.** A low-pressure chiller runs below atmospheric pressure on the low side. Opening it pulls air in. That inward leak is why the machine has a purge unit, and why a purge that never stops is a leak clue. The **15 psig** figure is the rupture-disc setting, not the idle pressure of R-123.

## epa 608 practice questions

**epa 608 practice questions** are the sets on this page. Each section is **25** questions, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section. The items are original. They are not the live form, not an ESCO bank, and not a PDF of official answers. A score here does not print the card.

People type that phrase when they want the questions, not a course outline. The buttons under Quick answers start a set. Core, Type I, Type II, and Type III stay four separate scores. Universal is all four. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What people ask for | What this page gives | Pass |
| --- | --- | --- |
| epa 608 practice questions | Original questions, with the answer after you mark one | 18 of 25 |
| One section on the proctored exam | The provider’s booklet | 18 of 25 |
| Universal | Four sections, 100 questions | 18 of 25 on each |

Four rules still show up in those questions. Refrigerant left in the hoses is recovered, not hissed into the shop. A 90 lb supermarket rack that takes 22 lb in a year is over the 20% commercial leak rate. A gauge that climbs after recovery means refrigerant is still leaving the oil. A Type III card does not open a rooftop.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four epa 608 practice questions

**1. Recovery is finished and the manifold is still on the ports. A helper cracks the service valves and lets the hose charge hiss into the shop. What is wrong?**

- A. Nothing. Hose refrigerant is too small to count
- B. The refrigerant still in the hoses is recovered, or the hoses use low-loss fittings. Opening the valves vents it
- C. Venting hoses is allowed if the refrigerant is an HFC
- D. The helper may vent the hoses once the recovery cylinder is warm

**Answer: B.** Refrigerant left in the hoses is still refrigerant. Recover it, or use low-loss fittings so the release stays small. Cracking the valves into the shop is venting. An HFC is still illegal to vent, and a warm cylinder does not empty the hoses.

**2. A supermarket rack holds 90 lb. Over 12 months the tech adds 22 lb. The owner says the commercial line is 20%, and 22 is under 20, so no repair is due. What is true?**

- A. The owner is right. 22 lb is under 20, so the rate does not matter
- B. 22 / 90 is about 24%. Commercial refrigeration is 20% once the charge is 50 lb or more, so the leak has to be repaired
- C. A supermarket rack is comfort cooling, so the line is 10% and 24% fails that line instead
- D. Leak rates apply only above 200 lb

**Answer: B.** The rate is refrigerant added over 12 months, divided by the full charge. 22 / 90 is about **24%**. A supermarket rack is commercial refrigeration, and that line is **20%** once the charge is **50 lb or more**. 24% is over 20%. The owner compared 22 pounds with the number 20 and skipped the division. Comfort cooling at 10% is a building chiller, not this rack.

**3. A household refrigerator is recovered, and the valves are closed. The low-side gauge climbs from 4 in. Hg back toward 0 psig while the unit sits. What should the tech do?**

- A. Open the system. 4 in. Hg was reached once, so the appliance is empty
- B. Wait and recover again. The climb means refrigerant is still boiling out of the oil
- C. Add nitrogen until the gauge reads 10 psig, then open it
- D. Vent the remaining vapor. A small appliance under 5 lb may be opened at any pressure

**Answer: B.** Oil holds refrigerant. After the machine stops, that refrigerant boils out and the gauge rises. Wait and recover again until the reading holds. Reaching **4 in. Hg** for a moment is not the end of the job if the pressure comes back. Under **5 lb** is the Type I size line. It is not permission to vent.

**4. A tech who holds only Type III is sent to recover a rooftop because a 608 card is a 608 card. What is wrong?**

- A. Nothing. Any Section 608 card covers every stationary appliance
- B. Type III is low-pressure chillers. A rooftop is high-pressure Type II equipment, and Type III does not cover it
- C. A rooftop is Type I if the charge is under 50 lb
- D. Rooftops are Section 609, so no 608 card applies

**Answer: B.** Type III is the low-pressure card: R-11, R-123, and similar chillers. A rooftop is a high-pressure appliance, so the card is Type II or Universal. The 50 lb line is the leak-rate floor, not a Type I size line. Section 609 is motor-vehicle air conditioning, not a rooftop.

## epa 608 free practice test

An **epa 608 free practice test** is the set on this page. Each section is **25** questions, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section. The free questions need no card and no account. A score here does not print the card.

Free means the questions on this page, each with an explanation after you mark one. It does not mean a PDF of the live form, and it does not mean an official bank. Core, Type I, Type II, and Type III stay four separate scores. Universal is all four. The buttons under Quick answers start a free set. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What people type | What this page gives | Pass |
| --- | --- | --- |
| epa 608 free practice test | The free questions on this page | 18 of 25 |
| One section on the proctored exam | The provider’s booklet | 18 of 25 |
| Universal | Four sections, 100 questions | 18 of 25 on each |

Four rules still show up on that free set. Leak-test pressure is dry nitrogen, never oxygen. A factory-sealed freezer with 3 lb and a running compressor is recovered to 90%, or 4 in. Hg. A field-charged split is Type II even when the charge is modest. A low-pressure chiller leak test stays at or below 10 psig.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four epa 608 free practice test questions

**1. The nitrogen cart is empty. A helper wheels over a green oxygen cylinder to pressure-test a split. What should the tech do?**

- A. Use the oxygen, cracked open slowly
- B. Stop. Leak-test pressure is dry nitrogen on a regulator with a relief valve. Oxygen can react with refrigerant oil
- C. Use shop air if the gauge stays under 50 psig
- D. Skip the leak test and charge the system

**Answer: B.** Dry nitrogen is inert. Oxygen or compressed air can react with refrigerant oil under pressure and add moisture. A slow crack of the oxygen valve does not make that safe. Shop air is not a substitute, and charging a system that was never leak-tested skips the check.

**2. A household freezer holds 3 lb of R-134a, and the compressor is running. The Type I recovery requirement is at least:**

- A. 80% of the charge
- B. 90% of the charge, or 4 in. Hg vacuum
- C. 25 mm Hg absolute
- D. 0 psig, then vent the rest

**Answer: B.** A running compressor on a small appliance is the **90%** path, or **4 in. Hg**. **80%** is the path when the compressor will not run. **25 mm Hg absolute** is a Type III evacuation number. Venting the rest is illegal. Under **5 lb** is the Type I size line. It is not permission to leave refrigerant in the cabinet.

**3. A 3-ton split was charged on the roof with 7 lb of R-410A. A helper says 7 lb is close to 5, so a Type I card is enough to open it. What is true?**

- A. The helper is right. Under 10 lb is Type I
- B. The split was charged in the field, and 7 lb is over 5 lb. Opening it is Type II
- C. R-410A makes every appliance Type III
- D. Under 15 lb the venting ban does not apply

**Answer: B.** A small appliance was manufactured, charged, and hermetically sealed in a factory with **5 lb or less**. This split fails both the factory seal and the 5 lb line. Type II is the card. The **15 lb** figure is the system-dependent recovery limit, not a certification type, and the venting ban still applies.

**4. A nitrogen leak test on an idle R-123 chiller reaches 12 psig and is still climbing. What should the tech do?**

- A. Keep going to 25 psig so the leak is easier to hear
- B. Stop. A low-pressure chiller leak test stays at or below 10 psig. The rupture disc opens at 15 psig
- C. Raise the shell to 15 psig, because that is the rupture-disc setting
- D. Switch to oxygen. Nitrogen is illegal on Type III machines

**Answer: B.** Stay at or below **10 psig**. The rupture disc is typically set at **15 psig**, so 12 psig is already past the leak-test cap and close to lifting the disc. The disc setting is not a target pressure. Oxygen is never the test gas.

## epa 608 test

An **epa 608 test** is the proctored Section 608 exam. This page is the practice for that test, not the sitting that prints the card. Each section is **25** questions, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section. Core is on every card. Type I, Type II, and Type III follow the machine. Universal is all four.

People type epa 608 test when they want the exam itself. The buttons under Quick answers start a practice set. An EPA-approved organization gives the real test. EPA does not, and CertReady does not. Motor-vehicle air conditioning is Section 609, a different test.

| What people type | What this page is | Pass |
| --- | --- | --- |
| epa 608 test | Practice for the proctored Section 608 exam | 18 of 25 |
| One section on that exam | The provider’s booklet | 18 of 25 |
| Universal | Four sections, 100 questions | 18 of 25 on each |

Four rules still show up on that test. Refrigerant that will change owners is reclaimed to AHRI 700. A factory-sealed dehumidifier with 4 lb is Type I even on R-410A. A 70 lb comfort-cooling split that takes 9 lb in a year is over the 10% line. An evacuated R-123 chiller is charged with vapor first.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four epa 608 test questions

**1. A shop recovered 18 lb of R-22 from one customer’s rooftop, filtered the oil out on site, and wants to sell that cylinder to a different contractor. What has to happen first?**

- A. Nothing. Filtering the oil is enough to sell it
- B. The refrigerant is reclaimed to AHRI 700 and chemically verified before it changes owners
- C. It can be sold if the cylinder is filled only to 80%
- D. A Type I card is enough, because 18 lb is under 50 lb

**Answer: B.** Recycling is on-site cleaning for reuse in equipment owned by the same person. A sale to a new owner needs reclaiming to **AHRI 700**. The **80%** fill is a cylinder rule. The **50 lb** line is the leak-rate floor, not a sales rule.

**2. A factory-sealed dehumidifier holds 4 lb of R-410A. A helper says R-410A is high pressure, so the card is Type II. What is true?**

- A. The helper is right. Any high-pressure refrigerant is Type II
- B. The unit was factory-sealed with 4 lb, so opening it is Type I
- C. Dehumidifiers are Type III because they pull water from air
- D. Under 5 lb no card is required

**Answer: B.** Type I is factory-manufactured, factory-charged, hermetically sealed, **5 lb or less**. The refrigerant name does not move a sealed 4 lb dehumidifier to Type II. Type II is equipment that is not a small appliance. Under **5 lb** does not cancel the card.

**3. A 70 lb split cools an office. Over 12 months the tech adds 9 lb. The owner says 9 is under 10, so the 10% comfort-cooling line is not crossed. What is true?**

- A. The owner is right. 9 lb is under 10
- B. 9 / 70 is about 13%. Comfort cooling is 10% once the charge is 50 lb or more, so the leak has to be repaired
- C. An office split is commercial refrigeration, so the line is 20% and 13% is fine
- D. Leak rates apply only to chillers

**Answer: B.** The rate is pounds added divided by the full charge. 9 / 70 is about **13%**, over **10%**. Comparing 9 pounds with the number 10 skips the division. An office split is comfort cooling, not commercial refrigeration. The charge clears **50 lb**, so the leak has to be repaired.

**4. An R-123 chiller is sitting at 25 mm Hg absolute after a major repair. The tech wants to dump liquid into the evaporator to finish faster. What should happen?**

- A. Dump the liquid. The vacuum will pull it in
- B. Charge vapor first until the water in the tubes cannot freeze, then liquid
- C. Charge liquid first, because vapor charging is only for Type II
- D. Break the vacuum with oxygen, then add liquid

**Answer: B.** Liquid flashed into a deep vacuum boils and can freeze the water in the tubes. Charge vapor first until the saturation temperature is above **32°F**, then liquid. **25 mm Hg absolute** is the evacuation level, not a reason to skip vapor charging. Oxygen is never the gas.

## epa practice test

An **epa practice test** on this page is the Section 608 drill, not a PDF of the live form. Each section is **25** questions, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section. Core is on every card. Type I, Type II, and Type III follow the machine. Universal is all four.

People type epa practice test when they want questions before they book. The buttons under Quick answers start a set. The longer name for the same drill is an EPA 608 practice test. Motor-vehicle air conditioning is Section 609, a different test. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What people type | What this page is | Pass |
| --- | --- | --- |
| epa practice test | Section 608 practice on this page | 18 of 25 |
| One section | Core, Type I, Type II, or Type III | 18 of 25 |
| Universal | Four sections, 100 questions | 18 of 25 on each |

Four rules still show up on that drill. An HFC with no chlorine has zero ozone-depletion potential, and it still may not be vented. A factory-sealed fountain with 12 ounces and a dead compressor is recovered to **80%**. A **60 lb** store rooftop that takes **8 lb** in a year is over the **10%** comfort-cooling line. A Type III chiller that rises from **25 mm Hg absolute** and stops near **0 psig** has a leak.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four epa practice test questions

**1. A helper says R-410A can be vented because it has no chlorine and an ozone-depletion potential of zero. What is true?**

- A. The helper is right. Zero ODP means the venting ban does not apply
- B. R-410A still may not be vented. Zero ODP does not cancel the venting ban
- C. Only CFCs are covered. HFCs can be vented after recovery of half the charge
- D. R-410A can be vented if the appliance is under 5 lb

**Answer: B.** Ozone-depletion potential and the venting ban are different rules. R-410A is an HFC with **zero** ODP, and it is still illegal to vent. The **5 lb** line decides Type I versus Type II. It is not permission to release the charge.

**2. A factory-sealed drinking fountain holds 12 ounces of R-134a. The compressor will not start. The Type I recovery requirement is at least:**

- A. 90% of the charge, or 4 in. Hg vacuum
- B. 80% of the charge
- C. 25 mm Hg absolute
- D. 0 psig, then vent the rest

**Answer: B.** A compressor that will not run is the **80%** path. **90%**, or **4 in. Hg**, is the path when the compressor runs. **25 mm Hg absolute** is a Type III evacuation number. Venting the rest is illegal. Under **5 lb** is the Type I size line. It is not permission to leave the charge in the cabinet.

**3. A 60 lb rooftop cools a retail store. Over 12 months the tech adds 8 lb. The owner says 8 is under 10, so the 10% comfort-cooling line is not crossed. What is true?**

- A. The owner is right. 8 lb is under 10
- B. 8 / 60 is about 13%. Comfort cooling is 10% once the charge is 50 lb or more, so the leak has to be repaired
- C. A store rooftop is commercial refrigeration, so the line is 20% and 13% is fine
- D. Leak rates apply only to chillers

**Answer: B.** The rate is pounds added divided by the full charge. 8 / 60 is about **13%**, over **10%**. Comparing 8 pounds with the number 10 skips the division. A store rooftop that cools the building is comfort cooling, not commercial refrigeration. The charge clears **50 lb**, so the leak has to be repaired.

**4. After a major repair, an R-123 chiller is pulled to 25 mm Hg absolute. Overnight the pressure rises and stops near 0 psig. What does that rise mean?**

- A. Moisture only, because the rise stopped before it passed 0 psig
- B. A leak. A rise that stops near atmospheric pressure means air entered the vacuum
- C. The rupture disc opened. The disc is set at 0 psig
- D. Normal. Type III machines sit at 0 psig when they are idle

**Answer: B.** A small rise that stops below atmospheric pressure can be moisture boiling off. A rise that continues to about **0 psig** means air entered, so the machine has a leak. The rupture disc is typically set at **15 psig**, not at 0. An idle low-pressure chiller is not supposed to climb from a deep vacuum to atmospheric pressure.

## 608 epa practice exam

A **608 epa practice exam** is the set on this page: **25** questions in a section, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section even when the others are perfect. The buttons under Quick answers start a set. A score here does not print the card.

People type 608 epa practice exam when they want the Section 608 drill with the number first. It is the same sitting as an EPA 608 practice test. Core, Type I, Type II, and Type III stay four separate scores. Universal is all four, not an average. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What people type | What this page is | Pass |
| --- | --- | --- |
| 608 epa practice exam | One section on this page | 18 of 25 |
| Type II card | Core + Type II | 18 of 25 on each |
| Universal | Core + Type I + Type II + Type III | 18 of 25 on each |

Four rules still decide that exam. Refrigerant cleaned on site with a filter-drier is recycled, and it may go back only into equipment of the same owner. A factory-sealed window unit with **3 lb** of R-410A stays Type I. A **100 lb** supermarket rack that takes **22 lb** in a year is over the **20%** commercial-refrigeration line. A low-pressure chiller leak test stays at or below **10 psig**.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four 608 epa practice exam questions

**1. A shop recovers R-22 from a customer's rooftop, cleans it on site with oil separation and a filter-drier, and wants to sell that refrigerant to a different shop. What is true?**

- A. On-site cleaning is reclaim, so the sale is allowed
- B. That refrigerant was recycled. Recycled refrigerant may return only to equipment of the same owner. A sale to a new owner needs reclaim to AHRI 700
- C. Any cleaned refrigerant can change owners if the cylinder is gray and yellow
- D. R-22 can be sold after recovery with no cleaning

**Answer: B.** Recycling is oil separation and filtration, usually on site. Reclaiming is reprocessing to **AHRI 700** and verifying it with a chemical analysis. Only reclaimed refrigerant can change ownership. The cylinder color does not replace that rule.

**2. A window unit left the factory sealed with 3 lb of R-410A. A tech opens it to replace a starting capacitor. Which card covers that opening?**

- A. Type II, because R-410A is a high-pressure refrigerant
- B. Type I. The unit was factory sealed with 5 lb or less, so the refrigerant name does not move it to Type II
- C. Type III, because a window unit is a small chiller
- D. Section 609, because the unit plugs into a wall

**Answer: B.** Type I is factory-sealed equipment with **5 lb or less**. R-410A being high-pressure does not override the factory seal and the charge. A field-charged split on R-410A would be Type II. A window unit is not a chiller and it is not motor-vehicle air conditioning.

**3. A 100 lb supermarket rack holds refrigerant for the cases. Over 12 months the tech adds 22 lb. Which statement is true?**

- A. 22% is under 30%, so no repair is required
- B. 22 / 100 is 22%. Commercial refrigeration is 20% once the charge is 50 lb or more, so the leak has to be repaired
- C. A supermarket rack is comfort cooling, so the line is 10% and 22% fails for that reason only
- D. Leak rates apply only above 200 lb

**Answer: B.** The rate is pounds added divided by the full charge. **22 / 100** is **22%**. A rack that cools cases is commercial refrigeration, so the line is **20%**, not 10% and not 30%. The charge clears **50 lb**, so the leak has to be repaired. **200 lb** is an evacuation-table number, not the leak-rate floor.

**4. A tech wants to leak-test a low-pressure chiller at 12 psig so a small leak shows faster. What is true?**

- A. 12 psig is fine. The rupture disc opens at 15 psig, so anything under 15 is safe
- B. Stay at or below 10 psig. 12 psig is already past the leak-test cap and close to the disc
- C. Low-pressure chillers are leak-tested at 25 mm Hg absolute
- D. Any pressure under 50 psig is allowed on Type III

**Answer: B.** The Type III leak test stays at or below about **10 psig**. The rupture disc typically opens at **15 psig**. Using 12 psig to "see the leak faster" risks lifting the disc and dumping the charge. **25 mm Hg absolute** is the evacuation level before a major repair, not a leak-test pressure.

## epa practice test 608

An **epa practice test 608** is the set on this page: **25** questions in a section, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section even when the others are perfect. The buttons under Quick answers start a set. A score here does not print the card.

People type epa practice test 608 when they want the Section 608 drill with the number last. It is the same sitting as an EPA 608 practice test. Core, Type I, Type II, and Type III stay four separate scores. Universal is all four, not an average. Motor-vehicle air conditioning is Section 609, a different test. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What people type | What this page is | Pass |
| --- | --- | --- |
| epa practice test 608 | One section on this page | 18 of 25 |
| Type I card | Core + Type I | 18 of 25 on each |
| Universal | Core + Type I + Type II + Type III | 18 of 25 on each |

Four rules still decide that drill. A recovery cylinder stops at **80%** of its water capacity. A factory-sealed vending machine with **1.5 lb** of R-134a and a dead compressor is recovered to **80%**. A **75 lb** office split that takes **9 lb** in a year is over the **10%** comfort-cooling line. An evacuated R-123 chiller is charged with **vapor first**.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four epa practice test 608 questions

**1. A tech keeps recovering into a cylinder that has already reached 90% of its water capacity, because the rooftop still has a few ounces left. What is true?**

- A. 90% is fine if the cylinder is gray and yellow
- B. Stop at 80%. The rest of the cylinder is vapor space, and 90% is already past the fill line
- C. Fill to 100% so the leftover ounces are not vented
- D. The 80% line applies only above 50 lb of refrigerant

**Answer: B.** A recovery cylinder stops at **80%** of its water capacity. The remaining space is for expansion when the shop warms up. Paint color does not raise the limit, and the 50 lb line is the leak-rate floor, not a cylinder rule.

**2. A vending machine left the factory sealed with 1.5 lb of R-134a. The compressor will not start. The Type I recovery requirement is at least:**

- A. 90% of the charge, or 4 in. Hg vacuum
- B. 80% of the charge
- C. 25 mm Hg absolute
- D. Nothing. Under 5 lb the leftover charge may stay in the cabinet

**Answer: B.** A compressor that will not run is the **80%** path. **90%**, or **4 in. Hg**, is the path when the compressor runs. **25 mm Hg absolute** is a Type III evacuation number. Under **5 lb** is the Type I size line. It is not permission to leave the charge in the cabinet.

**3. A 75 lb R-410A split cools a dental office. Over 12 months the tech adds 9 lb. Which statement is true?**

- A. 9 lb is under 10, so the 10% comfort-cooling line is not crossed
- B. 9 / 75 is 12%. Comfort cooling is 10% once the charge is 50 lb or more, so the leak has to be repaired
- C. A dental office is commercial refrigeration, so the line is 20% and 12% is fine
- D. Leak rates apply only to chillers

**Answer: B.** The rate is pounds added divided by the full charge. **9 / 75** is **12%**, over **10%**. Comparing 9 pounds with the number 10 skips the division. An office split is comfort cooling, not commercial refrigeration. The charge clears **50 lb**, so the leak has to be repaired.

**4. An R-123 chiller has been evacuated for a major repair. The tech wants to dump liquid in first so the charge goes faster. What is true?**

- A. Liquid first is correct. Vapor charging is only for Type II splits
- B. Charge vapor first until the saturation temperature is above 32°F, then liquid. Liquid into a deep vacuum can freeze the water in the tubes
- C. Charge liquid first, then pull 25 mm Hg absolute again
- D. Any order is fine if the recovery machine was made after November 15, 1993

**Answer: B.** Liquid flashed into a deep vacuum boils and can freeze the water in the tubes. Charge **vapor first** until the saturation temperature is above **32°F**, then liquid. **25 mm Hg absolute** is the evacuation level, not a reason to skip vapor charging.

## practice epa 608 test

A **practice epa 608 test** is the set on this page: **25** questions in a section, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section even when the others are perfect. The buttons under Quick answers start a set. A score here does not print the card.

People type practice epa 608 test when they want to sit the Section 608 drill before they book. The visit is practice, not the proctored form. Core, Type I, Type II, and Type III stay four separate scores. Universal is all four, not an average. Motor-vehicle air conditioning is Section 609, a different test. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What people type | What this page is | Pass |
| --- | --- | --- |
| practice epa 608 test | One section on this page | 18 of 25 |
| Type I card | Core + Type I | 18 of 25 on each |
| Universal | Core + Type I + Type II + Type III | 18 of 25 on each |

Four rules still decide that drill. Shop air is never the leak-test gas. A running small-appliance compressor is the **90%** path, or **4 in. Hg**. An R-410A rooftop under **200 lb** is evacuated to **0 in. Hg** before a major repair. A purge unit that runs all day on an R-123 chiller is an air leak.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four practice epa 608 test questions

**1. The nitrogen cylinder is empty, so a tech wants to leak-test a split with shop air at 120 psig. What is true?**

- A. Shop air is fine if the regulator is set under the nameplate
- B. Stop. Leak-test pressure is dry nitrogen. Shop air adds moisture and can react with the oil
- C. Shop air is required on R-410A, because nitrogen condenses
- D. Any gas is fine under 50 lb of charge

**Answer: B.** Dry nitrogen is the leak-test gas. Oxygen and compressed air can react with refrigerant oil under pressure, and shop air carries moisture. The **50 lb** line is the leak-rate floor, not permission to skip nitrogen. Stay at or below the low-side test pressure on the nameplate.

**2. A hotel PTAC left the factory sealed with 3 lb of R-22. The compressor runs. The Type I recovery requirement is at least:**

- A. 80% of the charge, because the cabinet is under 5 lb
- B. 90% of the charge, or 4 in. Hg vacuum
- C. 25 mm Hg absolute
- D. Nothing. A running compressor means the charge can stay in the unit

**Answer: B.** A compressor that runs is the **90%** path, or **4 in. Hg**. **80%** is the path when the compressor will not run. **25 mm Hg absolute** is a Type III evacuation number. Under **5 lb** is the Type I size line. It is not permission to leave the charge in the cabinet.

**3. A 120 lb R-410A rooftop is opened for a major repair. The recovery machine was made in 2018. The evacuation level is:**

- A. 15 in. Hg, because R-410A always uses the deep number
- B. 0 in. Hg. Other high-pressure refrigerant under 200 lb stops at atmospheric pressure
- C. 10 in. Hg, the R-22 number at 200 lb or more
- D. 25 mm Hg absolute

**Answer: B.** R-410A is high-pressure and it is not R-22. Under **200 lb**, with equipment made after November 15, 1993, the level is **0 in. Hg**. **15 in. Hg** is that same refrigerant at **200 lb** or more. **10 in. Hg** is R-22 at 200 lb or more. **25 mm Hg absolute** is a low-pressure chiller.

**4. After a tube repair, the purge unit on an R-123 chiller runs every few minutes all day. What does that run time mean?**

- A. The purge is doing its weekly oil change
- B. Air is leaking in. A low-pressure machine runs in a vacuum, so a purge that never rests is a leak
- C. The rupture disc is set too low
- D. Purge run time is normal until the shell reaches 15 psig

**Answer: B.** The low side of an R-123 chiller sits below atmospheric pressure, so a leak draws air in. The purge exists to remove that air. A unit that runs all day is a leak clue, not a maintenance cycle. **15 psig** is the rupture-disc setting, not the idle pressure of the chiller.

## epa 608 test practice

**epa 608 test practice** is the set on this page: **25** questions in a section, and **18 correct** passes it. You can miss **7**. **17 of 25** fails that section even when the others are perfect. The buttons under Quick answers start a set. A score here does not print the card.

People type epa 608 test practice when they want the Section 608 drill before the proctored sitting. The visit is practice. Core, Type I, Type II, and Type III stay four separate scores. Universal is all four, not an average. Motor-vehicle air conditioning is Section 609, a different test. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

| What people type | What this page is | Pass |
| --- | --- | --- |
| epa 608 test practice | One section on this page | 18 of 25 |
| Type I card | Core + Type I | 18 of 25 on each |
| Universal | Core + Type I + Type II + Type III | 18 of 25 on each |

Four rules still decide that drill. A recovery cylinder that leaves the shop is labeled with the refrigerant. A running small-appliance compressor is the **90%** path, or **4 in. Hg**. An industrial process appliance at **50 lb or more** is repaired when the annual leak rate is over **30%**. A Type III leak test stays at or below **10 psig**.

The line on the proctored sitting is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four epa 608 test practice questions

**1. The recovery cylinder is at 80% and the hydrostatic date is still good. The shop left the refrigerant label blank because everyone knows the cylinder holds R-22. What is still required before that cylinder leaves?**

- A. Nothing. 80% and a current test date are the only shipping rules
- B. Label it with the refrigerant contents. A current date and an 80% fill do not replace the label
- C. Paint the cylinder green so the shop can tell it is R-22
- D. Empty it to 50% so an unlabeled cylinder is safer to move

**Answer: B.** A recovery cylinder that leaves the shop is labeled with the refrigerant contents. DOT rules also call for the hazard class. The gray-and-yellow paint identifies a recovery cylinder. It does not name the refrigerant inside. **80%** is the fill limit, not a substitute for the label.

**2. A dorm refrigerator left the factory sealed with 5 ounces of R-134a. The compressor runs. Before the sealed system is opened, recovery must reach at least:**

- A. 80% of the charge, because 5 ounces is a tiny cabinet
- B. 90% of the charge, or 4 in. Hg vacuum
- C. 25 mm Hg absolute
- D. Nothing. A running compressor means the charge can stay in the cabinet

**Answer: B.** A compressor that runs is the **90%** path, or **4 in. Hg**. **80%** is the path when the compressor will not run. **25 mm Hg absolute** is a Type III evacuation number. Five ounces is under the **5 lb** Type I size line. It is not permission to leave the charge in the cabinet.

**3. A 150 lb process cooler is part of a manufacturing line. Over 12 months the tech adds 48 lb. Which statement is true?**

- A. 48 lb is under 50, so the leak-rate rule does not apply
- B. 48 / 150 is 32%. Industrial process refrigeration is 30% once the charge is 50 lb or more, so the leak has to be repaired
- C. A manufacturing line is comfort cooling, so the line is 10% and 32% fails for that reason only
- D. Industrial process refrigeration has no leak-rate line

**Answer: B.** The rate is pounds added divided by the full charge. 48 / 150 is **32%**. The use is industrial process refrigeration, so the line is **30%** once the charge is **50 lb or more**. Comparing 48 pounds with the number 50 skips the division. Comfort cooling at **10%** is a building chiller, not this process cooler.

**4. A nitrogen leak test on an idle R-123 chiller is held at 8 psig. Which statement is true?**

- A. Stop. Any pressure above 0 psig opens the rupture disc
- B. 8 psig is at or below the 10 psig leak-test cap. The rupture disc opens at 15 psig
- C. 8 psig is too low. The test has to reach 15 psig to prove the shell
- D. Nitrogen is illegal on a chiller. The test gas is oxygen

**Answer: B.** The Type III leak test stays at or below **10 psig**. **8 psig** is under that cap. The rupture disc typically opens at **15 psig**, so 8 is not a disc test. Oxygen is never the test gas. **25 mm Hg absolute** is the evacuation level before a major repair, not a leak-test pressure.

## epa 608 practice test type 3

An **EPA 608 practice test Type 3** is the low-pressure section, not a fifth exam. It is **25** questions, and **18 correct** passes it. You can miss **7**. The machines are centrifugal chillers on R-11, R-113, or R-123. The low side runs in a vacuum, so air leaks in and a purge unit that never stops is a leak.

Three numbers decide most of the section. A leak test stays at or below **10 psig**. The rupture disc opens at **15 psig**. Before a major repair, evacuate to **25 mm Hg absolute** when the recovery equipment was made after November 15, 1993. Charge **vapor first** until the water in the tubes cannot freeze, then liquid. The Type III-only set is [low-pressure chiller questions](/exams/epa-608/type-3). The pass line is the [EPA 608 passing score](/exams/epa-608/guides/passing-score).

### Four Type III practice questions

**1. A standing vacuum on an R-123 chiller rises from 25 mm Hg absolute toward 0 psig after you valve off the recovery machine. What does that rise mean?**

- A. The oil is too cold to hold a vacuum
- B. Refrigerant is still boiling off, or the system is leaking
- C. The rupture disc is set at 15 psig, so no vacuum can hold
- D. A purge unit is required before any vacuum will stay

**Answer: B.** A tight, empty system holds the deep vacuum. A rise means liquid refrigerant is still evaporating or air is leaking in. Wait until the boiling stops and read it again. The rupture disc does not explain a vacuum that will not hold.

**2. You are leak-testing a low-pressure chiller with nitrogen. The gauge is at 12 psig and still climbing. What should you do?**

- A. Continue to 25 psig so the leak is easier to hear
- B. Stop and bring the pressure back to 10 psig or below
- C. Replace the 15 psig rupture disc with a higher one, then continue
- D. Switch to compressed air, which is safer than nitrogen

**Answer: B.** The leak test stays at or below **10 psig** so you do not open the **15 psig** rupture disc. Raising the disc to make the test easier removes the vessel’s protection. Compressed air is not the test gas.

**3. Water flow through a low-pressure chiller is stopped during vapor recovery, and the recovery rate collapses. Why?**

- A. R-123 will not condense if any water is flowing
- B. The remaining refrigerant needs heat from that water to keep boiling
- C. The purge unit runs only when the tubes are dry
- D. Liquid recovery is illegal once the water stops

**Answer: B.** The evaporator tubes are the heat source. Without water flow, the remaining charge stops boiling and recovery crawls. Circulating warm water supplies that heat. It is not a reason to skip liquid recovery.

**4. A 400-pound R-123 centrifugal chiller cools an office building and loses 50 pounds in a year. Which leak-repair category applies?**

- A. Industrial process refrigeration, at 30%
- B. Commercial refrigeration, at 20%
- C. Comfort cooling, at 10%
- D. No category, because Type III machines are exempt

**Answer: C.** A chiller that cools a building is **comfort cooling**. Fifty pounds of 400 is **12.5%**, over the **10%** annual rate, and the charge is over **50 lb**, so the leak has to be repaired. The name “chiller” does not make it industrial process refrigeration. Type III is the certification type, not the leak category.

## 608 certification practice test

A **608 certification practice test** is a drill for the Section 608 card. It is not the card. Each section on the proctored exam is **25** questions, and **18 correct** passes that section. You can miss **7**. **17 of 25** fails it, even when every other section was perfect.

The sitting depends on the card you book:

| Card | Sections you sit | Scored questions | Pass |
| --- | --- | --- | --- |
| Type I | Core + Type I | 50 | 18 of 25 on each |
| Type II | Core + Type II | 50 | 18 of 25 on each |
| Type III | Core + Type III | 50 | 18 of 25 on each |
| Universal | Core + Type I + Type II + Type III | 100 | 18 of 25 on each |

There is no “18 of 50,” and the morning is not averaged. A **608 epa certification practice test** and an **epa 608 certification practice test** are this same drill. Core, Type II, Type III, and Universal are closed book and proctored. Some organizations still offer a Type I-only exam that is open book. A score on this page does not print the card and does not let you buy refrigerant. An EPA-approved organization prints the card. EPA does not, and CertReady does not.

The line on test day is the [EPA 608 passing score](/exams/epa-608/guides/passing-score). The employment default is [universal 608](/exams/epa-608/guides/universal). Who the Clean Air Act puts the duty on is [EPA Section 608](/exams/epa-608/guides/who-needs-certification). Start ten Core questions at [practice by section](/practice/epa-608/run?mode=CATEGORY&category=core&count=10).

### Four 608 certification practice questions

**1. A shop tells you to take a 608 certification practice test before you book. What is that drill for?**

- A. Section 609, the motor-vehicle air-conditioning exam
- B. The proctored Section 608 exam: 25 questions a section, 18 correct to pass
- C. A state contractor license that replaces the refrigerant card
- D. A website score that prints the card the same day

**Answer: B.** The practice set copies the shape of the sitting: **25** questions and **18** correct on each section. It does not print the card. Section 609 is cars and trucks. A state license is a separate credential.

**2. You want only the Type II card. How is that sitting scored?**

- A. 18 correct out of 50, averaged across Core and Type II
- B. 50 questions, with 18 of 25 on Core and 18 of 25 on Type II
- C. 100 questions, because every card includes all three types
- D. One 25-question Type II booklet, and Core is optional

**Answer: B.** Type II is Core plus Type II: **50** questions and two separate bars. **18 of 50** is not the rule. Universal is the **100**-question sitting. Core is not optional.

**3. Which sittings should you study as closed book?**

- A. Only Universal. Type II is open book
- B. Core, Type II, Type III, and Universal. Some organizations still offer Type I open book
- C. None. Section 608 is open book at every organization
- D. Type III only, because chillers are the hard section

**Answer: B.** Plan on a closed book and a proctor for Core, Type II, Type III, and Universal. A Type I-only path is the one some organizations still offer open book. Confirm that with the organization that will print the card, and study as if the book stays shut.

**4. You score 22 of 25 on every section of this practice test. Can you buy refrigerant for a split system tomorrow?**

- A. Yes. 22 of 25 is above 18, so the practice score is the card
- B. No. You still sit the proctored exam and receive a Type II or Universal card from an EPA-approved organization
- C. Yes, if the practice was timed
- D. No, because a split system is Section 609

**Answer: B.** A practice score does not print the card and does not lift the sales restriction. A split system is Type II, or Universal, not Section 609. Book the organization that will proctor you. The pass line on that sitting is still **18 of 25** on each section: [EPA 608 passing score](/exams/epa-608/guides/passing-score).

## epa 608 certification

**epa 608 certification** is the Section 608 card an EPA-approved organization prints. It is Core plus each type you pass, **18 of 25** on every section. Universal is Core plus Type I, Type II, and Type III: **100** questions, four separate scores. The card does not expire. A score on this page does not print it, and it does not let you buy refrigerant.

| Card | What you passed | Questions on that sitting |
| --- | --- | --- |
| Type I | Core + Type I | 50 |
| Type II | Core + Type II | 50 |
| Type III | Core + Type III | 50 |
| Universal | Core + Type I + Type II + Type III | 100 |

You need that card before you maintain, service, repair, or dispose of stationary air-conditioning or refrigeration equipment that could release refrigerant, and before you buy most regulated refrigerants. EPA does not sit you. CertReady does not print the card. Motor-vehicle air conditioning is Section 609, a different exam. Who the Clean Air Act puts the duty on is [EPA Section 608](/exams/epa-608/guides/who-needs-certification). The employment default is [universal 608](/exams/epa-608/guides/universal). Many techs sit the proctored exam [online with a live proctor](/exams/epa-608/guides/certification-online). Closed book still applies to Core, Type II, Type III, and Universal.

### Four epa 608 certification questions

**1. A supply house will not release a 25 lb cylinder of R-410A for a split system until you show epa 608 certification. Which card covers that sale?**

- A. Section 609, because some vehicles also use R-410A
- B. Core plus Type II, or Universal. Type I does not cover a field-charged split
- C. Any 608 card, including Type III only
- D. A passing score on this practice page

**Answer: B.** A field-charged split is Type II. Universal includes Type II. Type I is a factory-sealed appliance with **5 lb or less**. Type III is a low-pressure chiller. Section 609 does not let you buy refrigerant for stationary equipment. A practice score does not lift the sales restriction.

**2. Your epa 608 certification is Core and Type I. A lead asks you to recover a field-charged rooftop on that card. What is wrong?**

- A. Nothing. Type I covers every stationary system under 50 lb
- B. A field-charged rooftop is Type II. Type I is factory-sealed equipment with 5 lb or less
- C. Rooftops are Type III because they sit outside
- D. Rooftops are Section 609

**Answer: B.** Type I stops at factory-sealed small appliances. A rooftop charged in the field is Type II even when the charge is small. Sitting outdoors does not make it a chiller, and it is not motor-vehicle air conditioning.

**3. The card in your wallet is dated 2014. A new employer says epa 608 certification expires every five years. What is true?**

- A. The card expired in 2019 and the sitting has to be retaken
- B. The card does not expire. A lost-card replacement comes from the organization that tested you, not from EPA
- C. EPA mails a renewal card every five years
- D. The card is valid only in the state where you sat the exam

**Answer: B.** Section 608 certification does not expire, and it is valid in every state. EPA does not reissue it. The organization that proctored the exam replaces a lost card.

**4. A helper with no card is told to recover refrigerant from a charged window unit while the certified tech is at the parts house. Does epa 608 certification allow that?**

- A. Yes, if the helper watched the tech do it yesterday
- B. No. The helper may do that work only while a certified technician closely and continually supervises it
- C. Yes, because a window unit is under 5 lb and needs no card
- D. Yes, if the recovery cylinder is already on site

**Answer: B.** Opening a charged system requires the card, or close and continual supervision by someone who holds it. The charge being under **5 lb** decides Type I versus Type II. It does not cancel the requirement. An empty room is not supervision.

## Is there a free EPA 608 practice test PDF?

No. This site does not publish a PDF of the live exam or a free answer key. A download titled “EPA 608 test answers PDF” is not the proctored test, and it is often an old bank with the wrong numbers. The four questions above are the short set. The full bank is the practice buttons on this page. The passing line is still [18 of 25](/exams/epa-608/guides/passing-score) on every section.
`;

export function getExamGuides(examSlug: string): ExamGuide[] {
  return EXAM_GUIDES[examSlug] ?? [];
}

export function getExamGuide(examSlug: string, guideSlug: string): ExamGuide | undefined {
  return getExamGuides(examSlug).find((guide) => guide.slug === guideSlug);
}
