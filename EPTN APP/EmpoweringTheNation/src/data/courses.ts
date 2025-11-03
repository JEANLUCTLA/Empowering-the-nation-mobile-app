export interface Course {
  id: string;
  title: string;
  duration: string;
  price: number;
  category: '6-month' | '6-week';
  image: any;
  description: string;
  purpose: string;
  modules: string[];
  outcomes: string[];
}

export const courses: Course[] = [
  {
    id: 'firstaid',
    title: 'First Aid',
    duration: '6 months',
    price: 1500,
    category: '6-month',
    image: require('../../assets/images/aidImg.jpg'),
    description: 'Provide first aid awareness and basic life support',
    purpose: 'To provide first aid awareness and basic life support',
    modules: [
      'Wounds and bleeding',
      'Burns and fractures',
      'Emergency scene management',
      'Cardio-Pulmonary Resuscitation (CPR)',
      'Respiratory distress e.g., Choking, blocked airway'
    ],
    outcomes: [
      'Handle emergency situations confidently',
      'Provide basic life support',
      'Manage wounds, burns, and fractures',
      'Perform CPR correctly',
      'Respond to respiratory emergencies'
    ]
  },
  {
    id: 'sewing',
    title: 'Sewing',
    duration: '6 months',
    price: 1500,
    category: '6-month',
    image: require('../../assets/images/sew.jpeg'),
    description: 'Provide alterations and new garment tailoring services',
    purpose: 'To provide alterations and new garment tailoring services',
    modules: [
      'Types of stitches',
      'Threading a sewing machine',
      'Sewing buttons, zips, hems and seams',
      'Alterations',
      'Designing and sewing new garments'
    ],
    outcomes: [
      'Master different types of stitches',
      'Operate and maintain sewing machines',
      'Perform professional alterations',
      'Sew buttons, zips, hems and seams',
      'Design and create new garments from scratch'
    ]
  },
  {
    id: 'landscaping',
    title: 'Landscaping',
    duration: '6 months',
    price: 1500,
    category: '6-month',
    image: require('../../assets/images/gardeningImg.jpg'),
    description: 'Provide landscaping services for new and established gardens',
    purpose: 'To provide landscaping services for new and established gardens',
    modules: [
      'Indigenous and exotic plants and trees',
      'Fixed structures (fountains, statues, benches, tables, built-in braai)',
      'Balancing of plants and trees in a garden',
      'Identification of plant shapes and colours'
    ],
    outcomes: [
      'Identify and work with indigenous and exotic plants',
      'Install and maintain garden structures',
      'Create balanced and aesthetically pleasing garden designs',
      'Recognize different plant shapes and colors',
      'Design complete landscaping solutions'
    ]
  },
  {
    id: 'lifeskills',
    title: 'Life Skills',
    duration: '6 months',
    price: 1500,
    category: '6-month',
    image: require('../../assets/images/communicationImg.jpg'),
    description: 'Provide skills to navigate basic life necessities',
    purpose: 'To provide skills to navigate basic life necessities',
    modules: [
      'Opening a bank account',
      'Basic labour law (know your rights)',
      'Basic reading and writing literacy',
      'Basic numeric literacy'
    ],
    outcomes: [
      'Manage personal finances and banking',
      'Understand your rights as an employee',
      'Improve reading and writing skills',
      'Develop basic math skills for daily life',
      'Navigate essential life situations confidently'
    ]
  },
  {
    id: 'childminding',
    title: 'Child Minding',
    duration: '6 weeks',
    price: 750,
    category: '6-week',
    image: require('../../assets/images/childCareImg.jpg'),
    description: 'Provide basic child and baby care',
    purpose: 'To provide basic child and baby care',
    modules: [
      'Birth to six-month old baby needs',
      'Seven-month to one year old needs',
      'Toddler needs',
      'Educational toys'
    ],
    outcomes: [
      'Care for newborns and infants (0-6 months)',
      'Meet the needs of older babies (7-12 months)',
      'Understand and support toddler development',
      'Select and use appropriate educational toys',
      'Provide safe and nurturing child care'
    ]
  },
  {
    id: 'cooking',
    title: 'Cooking',
    duration: '6 weeks',
    price: 750,
    category: '6-week',
    image: require('../../assets/images/cookingImg.jpg'),
    description: 'Prepare and cook nutritious family meals',
    purpose: 'To prepare and cook nutritious family meals',
    modules: [
      'Nutritional requirements for a healthy body',
      'Types of protein, carbohydrates and vegetables',
      'Planning meals',
      'Preparation and cooking of meals'
    ],
    outcomes: [
      'Understand nutritional needs for health',
      'Work with different food groups effectively',
      'Plan balanced and nutritious meals',
      'Master food preparation and cooking techniques',
      'Create delicious and healthy family meals'
    ]
  },
  {
    id: 'gardenmaintenance',
    title: 'Garden Maintenance',
    duration: '6 weeks',
    price: 750,
    category: '6-week',
    image: require('../../assets/images/gardeningImg.jpg'),
    description: 'Provide basic knowledge of watering, pruning and planting',
    purpose: 'To provide basic knowledge of watering, pruning and planting in a domestic garden',
    modules: [
      'Water restrictions and the watering requirements of indigenous and exotic plants',
      'Pruning and propagation of plants',
      'Planting techniques for different plant types'
    ],
    outcomes: [
      'Manage water usage according to restrictions',
      'Understand different plant watering needs',
      'Master pruning techniques for plant health',
      'Learn plant propagation methods',
      'Apply proper planting techniques for various plants'
    ]
  }
];