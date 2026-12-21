export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  /**
   * Local image path relative to `public/` (e.g., '/images/certificates/kaggle-python.png')
   * or direct remote image URL.
   */
  image: string;
  alt?: string;
  /** External verification URL (e.g., Kaggle Learn certification page). */
  verifyUrl: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'kaggle-intermediate-ml',
    title: 'Intermediate Machine Learning',
    issuer: 'Kaggle',
    date: 'Oct 2026',
    image: '/images/certificates/kaggle-intermediate-ml.png',
    alt: 'Kaggle Certificate of Completion for Intermediate Machine Learning',
    verifyUrl:
      'https://www.kaggle.com/learn/certification/phangialoc/intermediate-machine-learning',
  },
  {
    id: 'kaggle-intro-ml',
    title: 'Intro to Machine Learning',
    issuer: 'Kaggle',
    date: 'Oct 2026',
    image: '/images/certificates/kaggle-intro-ml.png',
    alt: 'Kaggle Certificate of Completion for Intro to Machine Learning',
    verifyUrl:
      'https://www.kaggle.com/learn/certification/phangialoc/intro-to-machine-learning',
  },
  {
    id: 'kaggle-intro-programming',
    title: 'Intro to Programming',
    issuer: 'Kaggle',
    date: 'Oct 2026',
    image: '/images/certificates/kaggle-intro-programming.png',
    alt: 'Kaggle Certificate of Completion for Intro to Programming',
    verifyUrl:
      'https://www.kaggle.com/learn/certification/phangialoc/intro-to-programming',
  },
  {
    id: 'kaggle-python',
    title: 'Python',
    issuer: 'Kaggle',
    date: 'Oct 2026',
    image: '/images/certificates/kaggle-python.png',
    alt: 'Kaggle Certificate of Completion for Python',
    verifyUrl: 'https://www.kaggle.com/learn/certification/phangialoc/python',
  },
];
