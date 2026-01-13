import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/database.js';
import Hero from '../models/Hero.js';
import About from '../models/About.js';
import Education from '../models/Education.js';
import Service from '../models/Service.js';
import Location from '../models/Location.js';
import News from '../models/News.js';
import Contact from '../models/Contact.js';
import Settings from '../models/Settings.js';
import Admin from '../models/Admin.js';
import WorkExperience from '../models/WorkExperience.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Hero.deleteMany({});
    await About.deleteMany({});
    await Education.deleteMany({});
    await Service.deleteMany({});
    await Location.deleteMany({});
    await News.deleteMany({});
    await Contact.deleteMany({});
    await Settings.deleteMany({});

    // Seed Hero
    const hero = new Hero({
      title: 'Dr. Mustafa A.',
      subtitle: 'Hammad, MD',
      bio: 'Pioneering excellence in neurological care with over 20 years of dedicated experience',
      image: '', // Will be set via admin panel
      stats: [
        { label: 'Years Experience', value: '20+', icon: 'Clock' },
        { label: 'Specializations', value: '5', icon: 'Award' },
        { label: 'Patients Treated', value: '1000s', icon: 'Users' }
      ],
      specialties: [
        { name: 'Neurology' },
        { name: 'Pain Medicine' },
        { name: 'Sleep Medicine' },
        { name: 'Neurophysiology' }
      ],
      badge: 'Board Certified'
    });
    await hero.save();
    console.log('✓ Hero seeded');

    // Seed About
    const about = new About({
      fullBio: 'Dr. Mustafa Hammad is a highly accomplished physician with nearly two decades of experience in neurology, interventional pain management, regenerative medicine, sleep medicine, and clinical neurophysiology. Holding multiple prestigious certifications, he is board-certified by the American Board of Psychiatry and Neurology, American Board of Pain Medicine, American Board of Sleep Medicine, American Board of Clinical Neurophysiology, American Board of Regenerative Medicine, and American Board of Obesity Medicine, among others. His extensive training began in the United States, where he completed his medical degree at LECOM, residency in internal medicine and neurology at the State University of New York, and fellowship at Emory University. With a strong foundation in both internal medicine and neurology, Dr. Mustafa Hammad has dedicated his career to providing advanced, patient-centered care that addresses both common and complex neurological conditions. He spent over 14 years practicing in the United States at the NeuroMedical Institute, where he developed a reputation for excellence in managing chronic pain, neurological disorders, and sleep-related conditions. His expertise extends beyond neurology into innovative fields such as regenerative medicine and obesity medicine, reflecting his commitment to holistic and cutting-edge healthcare. In addition to his work in the USA, Dr. Mustafa Hammad has served as a consultant neurologist across Palestine and the UAE, making significant contributions to the advancement of neurological and pain management care in the region. He currently practices in Dubai, bringing with him a wealth of international experience, advanced interventional skills, and a strong focus on improving patients\' quality of life. His clinical approach combines evidence-based medicine with modern interventional and regenerative therapies to provide long-term, sustainable solutions for his patients. Fluent in Arabic and English, Dr. Mustafa Hammad is dedicated to making high-quality neurological and pain care accessible to a diverse patient population.',
      professionalBackground: 'Dr. Mustafa Hammad obtained his undergraduate degree in Neuroscience from The University of Pittsburgh, Pennsylvania graduating with Summa Cum Laude (highest honor). He continued to get his Osteopathic Medical degree (D.O.) from Lake Erie College of Osteopathic Medicine, Pennsylvania and his Medical Degree (M.D.) from University Health Sciences Antigua. Dr. Hammad moved to Stony Brook, New York where he did his combined residency training at the State University of New York (SUNY) in Internal Medicine and Neurology in 2004. Shortly after, he moved to Atlanta, Georgia where he did his fellowship training at Emory University in Clinical Neurophysiology/Neuromuscular Disorders and Sleep Medicine. He then moved to Panama City, Florida working with a private group and local hospitals as an attending neurologist, sleep and interventional pain specialist. He then established The NeuroMedical Institute in 2007 and The NeuroMedical Research Center in 2012. Dr. Hammad went on to establish Allmed Medical Center in Ramallah, Palestine in 2014 and two Allmed Medical Centers in North. In 2023, established services in Dubai UAE.',
      clinicalExperience: [
        { text: 'Nearly two decades of experience in neurological practice' },
        { text: 'Founder and President/CEO of The NeuroMedical Institute (2007-2020)' },
        { text: 'Founder of The NeuroMedical Research Center (2012)' },
        { text: 'Established Allmed Medical Center in Ramallah, Palestine (2014)' },
        { text: 'Established two Allmed Medical Centers in North' },
        { text: 'Established services in Dubai UAE (2023)' },
        { text: 'Currently practices as Consultant Neurologist in Dubai' },
        { text: 'Expertise in electrophysiology, diagnostic sleep studies, and minimally invasive pain interventions' },
        { text: 'Specialized in regenerative medicine and obesity medicine' }
      ]
    });
    await about.save();
    console.log('✓ About seeded');

    // Seed Education
    const education = new Education({
      undergraduate: {
        institution: 'University of Pittsburgh, Pennsylvania',
        degree: 'BS in Neuroscience',
        year: '1994',
        honors: 'Summa Cum Laude (Highest Honor)'
      },
      medicalDegrees: [
        {
          institution: 'Lake Erie College of Osteopathic Medicine, Pennsylvania',
          degree: 'Osteopathic Medical Degree (D.O.)',
          year: '2004'
        },
        {
          institution: 'University Health Sciences Antigua',
          degree: 'Medical Degree (M.D.)',
          year: '2004'
        }
      ],
      residencies: [
        {
          institution: 'Stony Brook Medicine/University Hospital',
          specialty: 'Internal Medicine',
          yearFrom: '1999',
          yearTo: '2000'
        },
        {
          institution: 'State University of New York (SUNY)',
          specialty: 'Combined Internal Medicine and Neurology',
          yearFrom: '2000',
          yearTo: '2004'
        }
      ],
      fellowships: [
        {
          institution: 'Emory University School of Medicine',
          specialty: 'Clinical Neurophysiology/Neuromuscular Disorders and Sleep Medicine',
          yearFrom: '2004',
          yearTo: '2005'
        }
      ],
      boardCertifications: [
        { name: 'Neurology', board: 'American Board of Psychiatry and Neurology' },
        { name: 'Regenerative Medicine', board: 'American Board of Regenerative Medicine' },
        { name: 'Interventional Pain Medicine', board: 'American Board of Interventional Pain Physicians' },
        { name: 'Pain Medicine', board: 'The American Board of Pain Medicine' },
        { name: 'Sleep Medicine', board: 'American Board of Sleep Medicine' },
        { name: 'Clinical Neurophysiology', board: 'American Board of the Subspecialty of Clinical Neurophysiology' },
        { name: 'Obesity Medicine', board: 'American Board of Obesity Medicine' },
        { name: 'Internal Medicine', board: 'American Board of Internal Medicine' }
      ],
      professionalFellowships: [
        { name: 'Fellow of the American College of Physicians', organization: 'F.A.C.P.' },
        { name: 'Fellow of the Interventional Pain Physicians', organization: 'F.I.P.P. - World Institute of Pain' },
        { name: 'Fellow of the American Academy of Neurology', organization: 'F.A.A.N.' },
        { name: 'Certified Principle Investigator', organization: 'C.P.I.' }
      ],
      licenses: [
        { state: 'Florida', type: 'State Medical License', yearFrom: '2005', yearTo: '2026' },
        { state: 'Georgia', type: 'State Medical License', yearFrom: '2004', yearTo: '2020' }
      ]
    });
    await education.save();
    console.log('✓ Education seeded');

    // Seed Services
    const services = [
      {
        title: 'Clinical Neurology',
        description: 'Comprehensive diagnosis and management of neurological disorders affecting the brain, spinal cord, and nervous system.',
        icon: 'Brain',
        order: 1
      },
      {
        title: 'Interventional Pain Medicine',
        description: 'Advanced interventional procedures including injections, nerve blocks, and minimally invasive pain interventions.',
        icon: 'Activity',
        order: 2
      },
      {
        title: 'Sleep Medicine',
        description: 'Diagnosis and interpretation of sleep studies, comprehensive care for sleep disorders.',
        icon: 'Moon',
        order: 3
      },
      {
        title: 'Clinical Neurophysiology',
        description: 'Advanced diagnostic testing and interpretation of electrical activity in the nervous system (EMG/NCS, EEG).',
        icon: 'Zap',
        order: 4
      },
      {
        title: 'Regenerative Medicine',
        description: 'Regenerative medicine approaches for pain management and tissue healing.',
        icon: 'Heart',
        order: 5
      }
    ];
    await Service.insertMany(services);
    console.log('✓ Services seeded');

    // Seed Locations
    const locations = [
      {
        name: 'The NeuroMedical Institute',
        address: '1931 Martin Luther Junior Blvd',
        city: 'Panama City',
        state: 'FL',
        country: 'United States',
        phone: '(850) 872-8880',
        email: '',
        isActive: true
      },
      {
        name: 'Dr. Sulaiman Al Habib Medical Center',
        address: 'Dubai Healthcare City',
        city: 'Dubai',
        state: '',
        country: 'United Arab Emirates',
        phone: '',
        email: '',
        isActive: true
      }
    ];
    await Location.insertMany(locations);
    console.log('✓ Locations seeded');

    // Seed News & Notices
    const news = new News({
      title: '2024 Legal Settlement Notice',
      content: 'In 2024 Dr. Hammad resolved a federal lawsuit regarding billing and controlled substance matters through a consent judgment. The matter was publicly announced by the United States Attorney\'s Office and the HHS Office of Inspector General. For full details, see the public notices linked below.',
      date: new Date('2024-06-01'),
      type: 'notice',
      links: [
        {
          text: 'U.S. Department of Justice Press Release',
          url: 'https://www.justice.gov/'
        },
        {
          text: 'HHS Office of Inspector General Announcement',
          url: 'https://oig.hhs.gov/'
        }
      ]
    });
    await news.save();
    console.log('✓ News seeded');

    // Seed Work Experience
    const workExperiences = [
      {
        title: 'Consultant Neurologist, Interventional Pain, Regenerative Medicine and Sleep Medicine',
        organization: 'NeuroMedical Institute',
        location: 'Panama City, Florida',
        yearFrom: '2006',
        yearTo: '2020',
        isCurrent: false,
        description: 'Founder and President/CEO of The NeuroMedical Institute'
      },
      {
        title: 'Consultant Neurologist, Interventional Pain, Regenerative Medicine and Sleep Medicine',
        organization: 'Allmed Medical Center',
        location: 'Ramallah, Palestine',
        yearFrom: '2014',
        yearTo: '',
        isCurrent: true,
        description: 'Established Allmed Medical Center in Ramallah, Palestine'
      },
      {
        title: 'Consultant Neurologist, Interventional Pain, Regenerative Medicine and Sleep Medicine',
        organization: 'C-37 DHC',
        location: 'Dubai, UAE',
        yearFrom: '2024',
        yearTo: '2025',
        isCurrent: false
      },
      {
        title: 'Consultant Neurologist, Interventional Pain, Regenerative Medicine and Sleep Medicine',
        organization: 'Dr Sulaiman Al Habib Medical Center',
        location: 'Dubai, UAE',
        yearFrom: '2025',
        yearTo: '',
        isCurrent: true
      }
    ];
    await WorkExperience.insertMany(workExperiences);
    console.log('✓ Work Experience seeded');

    // Seed Contact
    const contact = new Contact({
      email: 'contact@drmustafahammad.com',
      phone: '+971 58 846 4907',
      address: 'Dubai, UAE',
      socialLinks: []
    });
    await contact.save();
    console.log('✓ Contact seeded');

    // Seed Settings
    const settings = new Settings({
      siteTitle: 'Dr. Mustafa A. Hammad, MD',
      metaDescription: 'Board-certified neurologist and interventional pain specialist with over 20 years of clinical experience. Specializing in neurology, sleep medicine, and interventional pain procedures.',
      footerText: '© 2025 Dr. Mustafa A. Hammad, MD. All rights reserved.'
    });
    await settings.save();
    console.log('✓ Settings seeded');

    // Seed Admin (default: admin/admin123)
    const existingAdmin = await Admin.findOne({ username: 'admin' });
    if (!existingAdmin) {
      const admin = new Admin({
        username: 'admin',
        email: 'admin@drmustafahammad.com',
        password: 'admin123' // Will be hashed by pre-save hook
      });
      await admin.save();
      console.log('✓ Admin seeded (username: admin, password: admin123)');
    } else {
      console.log('✓ Admin already exists');
    }

    console.log('\n✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();

