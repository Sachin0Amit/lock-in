import type { Block } from '../../../src/data/library/types'

export const blocks10A7: Block[] = [
  {
    kind: 'quiz',
    title: 'The rungs, checked',
    items: [
      {
        q: 'The CEFR groups its six levels into three broad bands. Which pair of levels forms the Basic User band?',
        options: ['A2 and B1', 'A1 and A2', 'B1 and B2', 'C1 and C2'],
        answer: 1,
        explain: 'The letter at the front of each code names its band: A marks Basic User, B Independent User and C Proficient User, so the Basic band is exactly A1 and A2. \u2018A2 and B1\u2019 straddles two bands \u2014 A2 closes the Basic band and B1 opens the Independent one \u2014 so it is not a band at all. \u2018B1 and B2\u2019 is the whole Independent User band, and \u2018C1 and C2\u2019 is the whole Proficient User band; each is a real pair, just not the Basic one.',
      },
      {
        q: 'What did the Companion Volume of 2020 add to the CEFR?',
        options: ['a seventh level D1', 'the removal of the A-levels', 'a new scoring scale 0-20', 'mediation, online communication, plurilingual and pluricultural competence'],
        answer: 3,
        explain: 'The Companion Volume, published in 2020, left the six-level ladder untouched and extended the 2001 framework\u2019s descriptor set instead, adding scales for mediation, online communication and plurilingual and pluricultural competence. \u2018A seventh level D1\u2019 invents a rung the update never created \u2014 the ladder still ends at C2. \u2018The removal of the A-levels\u2019 contradicts the document itself, which reaffirms the full A1 to C2 scale, and \u2018a new scoring scale 0-20\u2019 confuses the CEFR, which defines descriptors rather than marks, with the rating scales of individual examinations.',
      },
      {
        q: 'A candidate\u2019s four IELTS skill scores average exactly 6.25. Which overall band score goes on the certificate?',
        options: ['6.5', '6.0', '6.25', '7.0'],
        answer: 0,
        explain: 'IELTS computes the overall band as the mean of the four skills, rounded to the nearest half band, and its published rule breaks exact ties upward: a mean ending in .25 rounds up to the next half band, and one ending in .75 up to the next whole band. A mean of exactly 6.25 is therefore a tie between 6.0 and 6.5, and the tie breaks upward to 6.5. \u20186.0\u2019 would round the tie down, which the rule forbids, and \u20186.25\u2019 is never printed at all, because certificates report only whole and half bands. \u20187.0\u2019 would need a mean of at least 6.75, well above what 6.25 earns.',
      },
      {
        q: 'Under the official IELTS-to-CEFR mapping, which CEFR level does an overall band score between 7.0 and 8.0 correspond to?',
        options: ['B2', 'C2', 'C1', 'B1'],
        answer: 2,
        explain: 'IELTS\u2019s official mapping places overall band scores from 7.0 to 8.0 at C1, the lower of the two Proficient User rungs. \u2018C2\u2019 belongs to the range 8.5 to 9.0, which sits above the band in the question. \u2018B2\u2019 corresponds to 5.5 to 6.5 and \u2018B1\u2019 to 4.0 to 5.0, so both fall entirely below the 7.0-8.0 range.',
      },
      {
        q: 'From January 2026 the TOEFL iBT total is reported on a 1-6 band scale. On that scale, how is the total score calculated?',
        options: ['the sum of the four sections', 'the best section score', 'the sum divided by two', 'the average of the four section scores rounded to the nearest half band'],
        answer: 3,
        explain: 'On the new 1-6 scale, ETS derives the total by averaging the four section scores and rounding to the nearest half band, so the highest possible total is 6 rather than 24. \u2018The sum of the four sections\u2019 is the arithmetic of the legacy 0-120 scale \u2014 four sections out of 30 each \u2014 which the January 2026 update retired. \u2018The best section score\u2019 is a single skill, not a total across all four, and \u2018the sum divided by two\u2019 is a division the published scoring procedure never performs.',
      },
    ],
  },
]
