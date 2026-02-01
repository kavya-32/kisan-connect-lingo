import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      title: "Kisan-Connect",
      subtitle: "Smart farming advice in local languages",
      translateAdvice: "Translate Farming Advice",
      placeholder: "Enter technical farming or medical advice in English...",
      translate: "Translate",
      simplify: "Simplify",
      translatedText: "Translated Text:",
      selectLanguage: "Select Language:",
      about: "About",
      navFeatures: "Features",
      contact: "Contact",
      footer: "© 2026 Kisan-Connect. Empowering farmers with AI-powered localization.",
      hero: {
        cta: "Try Translation Demo",
        learnMore: "Learn More"
      },
      demo: {
        title: "Try Our AI Translation",
        description: "Experience instant translation of farming and medical content into local languages",
        inputTitle: "English Input",
        outputTitle: "Translated Output",
        inputLabel: "English Text",
        outputLabel: "Translated Text",
        inputPlaceholder: "Enter farming or medical advice in English...",
        outputPlaceholder: "Your translated text will appear here",
        translating: "Translating...",
        translateButton: "Translate",
        proTipTitle: "Pro Tip:",
        proTipText: "This translation is powered by AI and understands farming terminology context. For best results, use clear, technical language."
      },
      aboutSection: {
        title: "About Us",
        subtitle: "Empowering farmers and healthcare workers with technology",
        problemTitle: "Real-World Problems We Solve",
        problems: {
          farming: {
            title: "Farming Challenges",
            items: [
              "Farmers cannot understand modern agricultural techniques written in English, missing out on improved crop yields and sustainable farming methods.",
              "Complex government schemes and subsidies remain inaccessible due to language barriers, preventing farmers from availing crucial financial support.",
              "Pest and disease management information is unavailable in local languages, leading to crop losses and reduced agricultural productivity.",
              "Weather-based farming advice and climate change adaptation strategies are not accessible to farmers who don't speak English."
            ]
          },
          healthcare: {
            title: "Healthcare Challenges",
            items: [
              "Rural healthcare workers struggle to understand medical prescriptions and treatment protocols written in technical English.",
              "Maternal and child health information, vaccination schedules, and preventive care guidelines are not available in local languages.",
              "Disease prevention and outbreak management information doesn't reach communities effectively due to language barriers.",
              "Integration of traditional medicine knowledge with modern healthcare practices remains difficult for local practitioners."
            ]
          },
          economic: {
            title: "Economic & Social Challenges",
            items: [
              "Market price information and agricultural commodity trading knowledge is not accessible in regional languages.",
              "Financial literacy and banking services information for rural farmers remains in English, limiting economic opportunities.",
              "Digital divide prevents rural communities from accessing online agricultural and health resources.",
              "Government policy changes and new agricultural programs don't reach farmers in their native languages."
            ]
          }
        },
        solutionTitle: "Our Comprehensive Solution",
        solutions: {
          translation: {
            title: "AI-Powered Translation",
            description: "Instant, accurate translation of technical content into 6 major Indian languages using advanced AI that understands agricultural and medical terminology."
          },
          accessibility: {
            title: "Universal Accessibility",
            description: "Making expert knowledge available to every farmer and healthcare worker, regardless of their English proficiency or location."
          },
          localization: {
            title: "Cultural Localization",
            description: "Content adapted not just linguistically but culturally, incorporating local farming practices and traditional healthcare knowledge."
          },
          integration: {
            title: "Seamless Integration",
            description: "Easy integration with existing agricultural extension services, healthcare systems, and government programs."
          }
        },
        impact: {
          title: "Real Impact Stories",
          stories: [
            {
              title: "Rajesh's Rice Revolution",
              description: "A small farmer in Bihar who couldn't read English learned System of Rice Intensification techniques in Hindi, increasing his yield by 40% and becoming a local farming expert."
            },
            {
              title: "Priya's Health Mission",
              description: "An ASHA worker in Odisha now provides accurate vaccination information in Odia, improving community immunization rates from 65% to 92%."
            },
            {
              title: "Mango Cooperative Success",
              description: "Farmers in Maharashtra accessed export-quality mango cultivation techniques in Marathi, enabling them to meet international standards and increase export earnings by 300%."
            }
          ]
        }
      },
      features: {
        title: "Key Features & Use Cases",
        subtitle: "Practical applications that solve real problems",
        categories: {
          agricultural: {
            title: "Agricultural Applications",
            description: "Making modern farming techniques accessible to everyone.",
            items: [
              {
                title: "Crop Disease Management",
                description: "Translate fungal infection treatments, pesticide application guides, and organic disease control methods into local languages.",
                example: "A farmer in Punjab can now understand powdery mildew treatment protocols in Punjabi, saving their wheat crop worth ₹50,000."
              },
              {
                title: "Modern Farming Techniques",
                description: "Convert precision farming, hydroponics, and vertical farming guides from English to regional languages.",
                example: "Tribal farmers in Jharkhand learn drip irrigation techniques in Hindi, increasing water efficiency by 60%."
              },
              {
                title: "Government Scheme Information",
                description: "Make PM-KISAN, soil health card programs, and agricultural subsidy information accessible in local languages.",
                example: "Farmers in Tamil Nadu now understand and avail Pradhan Mantri Fasal Bima Yojana benefits in Tamil."
              },
              {
                title: "Market Intelligence",
                description: "Translate commodity price trends, export quality standards, and market linkage information.",
                example: "Grape farmers in Maharashtra access global export standards in Marathi, improving their international market access."
              }
            ]
          },
          healthcare: {
            title: "Healthcare Applications",
            description: "Medical content translation for rural healthcare workers",
            items: [
              {
                title: "Medical Prescriptions",
                description: "Translate complex medical prescriptions, drug interactions, and dosage instructions into local languages.",
                example: "An ASHA worker in Rajasthan explains antibiotic regimens for children in Rajasthani, improving treatment compliance."
              },
              {
                title: "Disease Prevention",
                description: "Convert vaccination schedules, epidemic management protocols, and health education materials.",
                example: "During COVID-19, healthcare workers distributed prevention guidelines in 15 local languages, reaching 50 million people."
              },
              {
                title: "Maternal & Child Health",
                description: "Translate antenatal care, immunization schedules, and newborn care instructions.",
                example: "Mothers in West Bengal receive accurate breastfeeding and nutrition advice in Bengali, reducing infant malnutrition rates."
              },
              {
                title: "Mental Health Support",
                description: "Make mental health awareness, counseling techniques, and support resources available locally.",
                example: "Rural communities in Kerala access depression screening tools and coping strategies in Malayalam."
              }
            ]
          },
          educational: {
            title: "Educational Applications",
            description: "Knowledge dissemination for rural development",
            items: [
              {
                title: "Agricultural Training",
                description: "Translate extension service materials, training manuals, and best practice guides.",
                example: "Krishi Vigyan Kendras conduct farmer training programs in local languages, increasing participation by 300%."
              },
              {
                title: "Financial Literacy",
                description: "Convert banking services, loan application processes, and financial planning information.",
                example: "Women self-help groups in Karnataka learn microfinance concepts in Kannada, improving loan utilization."
              },
              {
                title: "Climate Adaptation",
                description: "Translate climate-resilient farming techniques and disaster management protocols.",
                example: "Farmers in drought-prone Bundelkhand adopt climate-smart agriculture practices in Bundeli dialect."
              },
              {
                title: "Sustainable Practices",
                description: "Convert organic farming, water conservation, and biodiversity conservation information.",
                example: "Coastal communities in Odisha implement sustainable aquaculture practices in Odia."
              }
            ]
          }
        }
      },
      languages: {
        hi: "Hindi",
        bn: "Bengali",
        te: "Telugu",
        mr: "Marathi",
        ta: "Tamil",
        gu: "Gujarati"
      }
    }
  },
  hi: {
    translation: {
      title: "किसान-कनेक्ट",
      subtitle: "स्थानीय भाषाओं में स्मार्ट कृषि सलाह",
      translateAdvice: "कृषि सलाह अनुवाद करें",
      placeholder: "अंग्रेजी में तकनीकी कृषि या चिकित्सा सलाह दर्ज करें...",
      translate: "अनुवाद करें",
      simplify: "सरल बनाएं",
      translatedText: "अनुवादित पाठ:",
      selectLanguage: "भाषा चुनें:",
      about: "हमारे बारे में",
      navFeatures: "विशेषताएं",
      contact: "संपर्क",
      footer: "© 2026 किसान-कनेक्ट. AI-संचालित स्थानीयकरण के साथ किसानों को सशक्त बनाना।",
      hero: {
        cta: "अनुवाद डेमो आज़माएं",
        learnMore: "और जानें"
      },
      demo: {
        title: "हमारे AI अनुवाद को आज़माएं",
        description: "कृषि और चिकित्सा सामग्री का स्थानीय भाषाओं में तत्काल अनुवाद का अनुभव करें",
        inputTitle: "अंग्रेजी इनपुट",
        outputTitle: "अनुवादित आउटपुट",
        inputLabel: "अंग्रेजी पाठ",
        outputLabel: "अनुवादित पाठ",
        inputPlaceholder: "अंग्रेजी में कृषि या चिकित्सा सलाह दर्ज करें...",
        outputPlaceholder: "आपका अनुवादित पाठ यहां दिखाई देगा",
        translating: "अनुवाद हो रहा है...",
        translateButton: "अनुवाद करें",
        proTipTitle: "प्रो टिप:",
        proTipText: "यह अनुवाद AI द्वारा संचालित है और कृषि शब्दावली के संदर्भ को समझता है। सर्वोत्तम परिणामों के लिए, स्पष्ट, तकनीकी भाषा का उपयोग करें।"
      },
      aboutSection: {
        title: "हमारे बारे में",
        subtitle: "किसानों और स्वास्थ्य कार्यकर्ताओं को प्रौद्योगिकी के साथ सशक्त बनाना",
        problemTitle: "हम जो वास्तविक समस्याएं हल करते हैं",
        problems: {
          farming: {
            title: "कृषि चुनौतियां",
            items: [
              "किसान अंग्रेजी में लिखी गई आधुनिक कृषि तकनीकों को नहीं समझ पाते, जिससे बेहतर फसल उत्पादन और टिकाऊ कृषि विधियों से वंचित रह जाते हैं।",
              "भाषा की बाधाओं के कारण जटिल सरकारी योजनाएं और सब्सिडी पहुंच से बाहर रहती हैं, जिससे किसान महत्वपूर्ण वित्तीय सहायता प्राप्त करने से वंचित रहते हैं।",
              "कीट और बीमारी प्रबंधन की जानकारी स्थानीय भाषाओं में उपलब्ध नहीं है, जिससे फसल की हानि और कृषि उत्पादकता में कमी आती है।",
              "मौसम-आधारित कृषि सलाह और जलवायु परिवर्तन अनुकूलन रणनीतियां उन किसानों तक नहीं पहुंच पातीं जो अंग्रेजी नहीं बोलते।"
            ]
          },
          healthcare: {
            title: "स्वास्थ्य चुनौतियां",
            items: [
              "ग्रामीण स्वास्थ्य कार्यकर्ता तकनीकी अंग्रेजी में लिखी गई चिकित्सा नुस्खों और उपचार प्रोटोकॉल को समझने में संघर्ष करते हैं।",
              "मातृ और बाल स्वास्थ्य जानकारी, टीकाकरण कार्यक्रम, और निवारक देखभाल दिशानिर्देश स्थानीय भाषाओं में उपलब्ध नहीं हैं।",
              "बीमारी निवारण और महामारी प्रबंधन की जानकारी भाषा की बाधाओं के कारण समुदायों तक प्रभावी रूप से नहीं पहुंच पाती।",
              "स्थानीय चिकित्सकों के लिए पारंपरिक चिकित्सा ज्ञान को आधुनिक स्वास्थ्य प्रथाओं के साथ एकीकृत करना कठिन बना हुआ है।"
            ]
          },
          economic: {
            title: "आर्थिक और सामाजिक चुनौतियां",
            items: [
              "बाजार मूल्य जानकारी और कृषि वस्तु व्यापार ज्ञान क्षेत्रीय भाषाओं में पहुंच योग्य नहीं है।",
              "ग्रामीण किसानों के लिए वित्तीय साक्षरता और बैंकिंग सेवाएं की जानकारी अंग्रेजी में बनी हुई है, जो आर्थिक अवसरों को सीमित करती है।",
              "डिजिटल विभाजन ग्रामीण समुदायों को ऑनलाइन कृषि और स्वास्थ्य संसाधनों तक पहुंचने से रोकता है।",
              "सरकारी नीति परिवर्तन और नई कृषि कार्यक्रम किसानों तक उनकी मूल भाषाओं में नहीं पहुंच पाते।"
            ]
          }
        },
        solutionTitle: "हमारा व्यापक समाधान",
        solutions: {
          translation: {
            title: "AI-संचालित अनुवाद",
            description: "कृषि और चिकित्सा शब्दावली को समझने वाली उन्नत AI का उपयोग करके तकनीकी सामग्री का 6 प्रमुख भारतीय भाषाओं में तत्काल, सटीक अनुवाद।"
          },
          accessibility: {
            title: "सार्वभौमिक पहुंच",
            description: "प्रत्येक किसान और स्वास्थ्य कार्यकर्ता को विशेषज्ञ ज्ञान उपलब्ध कराना, चाहे उनकी अंग्रेजी प्रवीणता या स्थान कुछ भी हो।"
          },
          localization: {
            title: "सांस्कृतिक स्थानीकरण",
            description: "सामग्री को न केवल भाषाई रूप से बल्कि सांस्कृतिक रूप से भी अनुकूलित किया गया, जिसमें स्थानीय कृषि प्रथाएं और पारंपरिक स्वास्थ्य ज्ञान शामिल हैं।"
          },
          integration: {
            title: "निर्बाध एकीकरण",
            description: "मौजूदा कृषि विस्तार सेवाओं, स्वास्थ्य प्रणालियों और सरकारी कार्यक्रमों के साथ आसान एकीकरण।"
          }
        },
        impact: {
          title: "वास्तविक प्रभाव की कहानियां",
          stories: [
            {
              title: "राजेश की चावल क्रांति",
              description: "बिहार के एक छोटे किसान जो अंग्रेजी नहीं पढ़ सकता था, हिंदी में चावल तीव्रता प्रणाली तकनीकों को सीखा, जिससे उसकी उपज 40% बढ़ी और वह स्थानीय कृषि विशेषज्ञ बन गया।"
            },
            {
              title: "प्रिया की स्वास्थ्य मिशन",
              description: "ओडिशा की एक ASHA कार्यकर्ता अब ओडिया में सटीक टीकाकरण जानकारी प्रदान करती है, जिससे सामुदायिक टीकाकरण दर 65% से 92% तक सुधरी।"
            },
            {
              title: "आम सहकारी की सफलता",
              description: "महाराष्ट्र के किसान मराठी में निर्यात-गुणवत्ता आम खेती तकनीकों तक पहुंचे, जिससे उन्हें अंतरराष्ट्रीय मानकों को पूरा करने और निर्यात आय में 300% की वृद्धि करने में सक्षम बनाया।"
            }
          ]
        }
      },
      features: {
        title: "मुख्य विशेषताएं और उपयोग के मामले",
        subtitle: "व्यावहारिक अनुप्रयोग जो वास्तविक समस्याओं को हल करते हैं",
        categories: {
          agricultural: {
            title: "कृषि अनुप्रयोग",
            description: "आधुनिक कृषि तकनीकों को सभी के लिए सुलभ बनाना।",
            items: [
              {
                title: "फसल रोग प्रबंधन",
                description: "कवक संक्रमण उपचार, कीटनाशक अनुप्रयोग मार्गदर्शिकाएं, और जैविक रोग नियंत्रण विधियों को स्थानीय भाषाओं में अनुवाद करें।",
                example: "पंजाब के एक किसान अब पंजाबी में पाउडरी मिल्ड्यू उपचार प्रोटोकॉल को समझ सकता है, जिससे उनकी गेहूं की फसल बची जिसकी कीमत ₹50,000 है।"
              },
              {
                title: "आधुनिक कृषि तकनीकें",
                description: "सटीक कृषि, हाइड्रोपोनिक्स, और लंबवत कृषि मार्गदर्शिकाओं को अंग्रेजी से क्षेत्रीय भाषाओं में परिवर्तित करें।",
                example: "झारखंड के आदिवासी किसान हिंदी में ड्रिप सिंचाई तकनीकों को सीखते हैं, जिससे पानी की दक्षता 60% बढ़ती है।"
              },
              {
                title: "सरकारी योजना की जानकारी",
                description: "PM-KISAN, मिट्टी स्वास्थ्य कार्ड कार्यक्रमों, और कृषि सब्सिडी जानकारी को स्थानीय भाषाओं में पहुंच योग्य बनाएं।",
                example: "तमिलनाडु के किसान अब तमिल में प्रधान मंत्री फसल बीमा योजना के लाभों को समझते और प्राप्त करते हैं।"
              },
              {
                title: "बाजार बुद्धिमत्ता",
                description: "वस्तु मूल्य रुझानों, निर्यात गुणवत्ता मानकों, और बाजार कड़ीकरण जानकारी का अनुवाद करें।",
                example: "महाराष्ट्र के अंगूर किसान मराठी में वैश्विक निर्यात मानकों तक पहुंचते हैं, जिससे उनका अंतरराष्ट्रीय बाजार पहुंच में सुधार होता है।"
              }
            ]
          },
          healthcare: {
            title: "स्वास्थ्य अनुप्रयोग",
            description: "ग्रामीण स्वास्थ्य कार्यकर्ताओं के लिए चिकित्सा सामग्री अनुवाद",
            items: [
              {
                title: "चिकित्सा नुस्खे",
                description: "जटिल चिकित्सा नुस्खों, दवा अंतःक्रियाओं, और खुराक निर्देशों को स्थानीय भाषाओं में अनुवाद करें।",
                example: "राजस्थान की एक ASHA कार्यकर्ता राजस्थानी में बच्चों के लिए एंटीबायोटिक शासन की व्याख्या करती है, जिससे उपचार अनुपालन में सुधार होता है।"
              },
              {
                title: "बीमारी निवारण",
                description: "टीकाकरण कार्यक्रमों, महामारी प्रबंधन प्रोटोकॉल, और स्वास्थ्य शिक्षा सामग्री को परिवर्तित करें।",
                example: "COVID-19 के दौरान, स्वास्थ्य कार्यकर्ता 15 स्थानीय भाषाओं में निवारण दिशानिर्देश वितरित करते हैं, जिससे 5 करोड़ लोगों तक पहुंच होती है।"
              },
              {
                title: "मातृ और बाल स्वास्थ्य",
                description: "गर्भावस्था देखभाल, टीकाकरण कार्यक्रमों, और नवजात देखभाल निर्देशों का अनुवाद करें।",
                example: "पश्चिम बंगाल की माताएं बंगाली में सटीक स्तनपान और पोषण सलाह प्राप्त करती हैं, जिससे शिशु कुपोषण दर में कमी आती है।"
              },
              {
                title: "मानसिक स्वास्थ्य सहायता",
                description: "मानसिक स्वास्थ्य जागरूकता, परामर्श तकनीकों, और सहायता संसाधनों को स्थानीय रूप से उपलब्ध कराएं।",
                example: "केरल के ग्रामीण समुदाय मलयालम में अवसाद जांच उपकरण और सामना रणनीतियों तक पहुंचते हैं।"
              }
            ]
          },
          educational: {
            title: "शैक्षिक अनुप्रयोग",
            description: "ग्रामीण विकास के लिए ज्ञान प्रसार",
            items: [
              {
                title: "कृषि प्रशिक्षण",
                description: "विस्तार सेवा सामग्री, प्रशिक्षण पुस्तिकाओं, और सर्वोत्तम अभ्यास मार्गदर्शिकाओं का अनुवाद करें।",
                example: "कृषि विज्ञान केंद्र किसान प्रशिक्षण कार्यक्रम स्थानीय भाषाओं में आयोजित करते हैं, जिससे भागीदारी 300% बढ़ती है।"
              },
              {
                title: "वित्तीय साक्षरता",
                description: "बैंकिंग सेवाओं, ऋण आवेदन प्रक्रियाओं, और वित्तीय योजना जानकारी को परिवर्तित करें।",
                example: "कर्नाटक की महिला स्वयं सहायता समूह कन्नड़ में सूक्ष्म वित्त अवधारणाएं सीखती हैं, जिससे ऋण उपयोग में सुधार होता है।"
              },
              {
                title: "जलवायु अनुकूलन",
                description: "जलवायु-लचीली कृषि तकनीकों और आपदा प्रबंधन प्रोटोकॉल का अनुवाद करें।",
                example: "बुंदेलखंड के सूखा-प्रवण किसान बुंदेली बोली में जलवायु-बुद्धिमान कृषि प्रथाओं को अपनाते हैं।"
              },
              {
                title: "टिकाऊ अभ्यास",
                description: "जैविक कृषि, जल संरक्षण, और जैव विविधता संरक्षण जानकारी को परिवर्तित करें।",
                example: "ओडिशा के तटीय समुदाय ओडिया में टिकाऊ मत्स्य पालन प्रथाओं को लागू करते हैं।"
              }
            ]
          }
        }
      },
      languages: {
        hi: "हिंदी",
        bn: "बंगाली",
        te: "तेलुगु",
        mr: "मराठी",
        ta: "तमिल",
        gu: "गुजराती"
      }
    }
  },
  bn: {
    translation: {
      title: "কিষাণ-কানেক্ট",
      subtitle: "স্থানীয় ভাষায় স্মার্ট কৃষি পরামর্শ",
      translateAdvice: "কৃষি পরামর্শ অনুবাদ করুন",
      placeholder: "ইংরেজিতে প্রযুক্তিগত কৃষি বা চিকিৎসা পরামর্শ লিখুন...",
      translate: "অনুবাদ করুন",
      simplify: "সরল করুন",
      translatedText: "অনুবাদিত টেক্সট:",
      selectLanguage: "ভাষা নির্বাচন করুন:",
      about: "আমাদের সম্পর্কে",
      navFeatures: "বৈশিষ্ট্য",
      contact: "যোগাযোগ",
      footer: "© ২০২৬ কিষাণ-কানেক্ট। AI-চালিত স্থানীয়করণের মাধ্যমে কৃষকদের ক্ষমতায়ন।",
      hero: {
        cta: "অনুবাদ ডেমো চেষ্টা করুন",
        learnMore: "আরও জানুন"
      },
      demo: {
        title: "আমাদের AI অনুবাদ চেষ্টা করুন",
        description: "স্থানীয় ভাষায় কৃষি এবং চিকিৎসা সামগ্রীর তাত্ক্ষণিক অনুবাদ অভিজ্ঞতা",
        inputTitle: "ইংরেজি ইনপুট",
        outputTitle: "অনুবাদিত আউটপুট",
        inputLabel: "ইংরেজি টেক্সট",
        outputLabel: "অনুবাদিত টেক্সট",
        inputPlaceholder: "ইংরেজিতে কৃষি বা চিকিৎসা পরামর্শ লিখুন...",
        outputPlaceholder: "আপনার অনুবাদিত টেক্সট এখানে প্রদর্শিত হবে",
        translating: "অনুবাদ হচ্ছে...",
        translateButton: "অনুবাদ করুন",
        proTipTitle: "প্রো টিপ:",
        proTipText: "এই অনুবাদটি AI দ্বারা চালিত এবং কৃষি পরিভাষা প্রসঙ্গ বোঝে। সর্বোত্তম ফলাফলের জন্য, স্পষ্ট, প্রযুক্তিগত ভাষা ব্যবহার করুন।"
      },
      aboutSection: {
        title: "আমাদের সম্পর্কে",
        subtitle: "প্রযুক্তির মাধ্যমে কৃষক এবং স্বাস্থ্যকর্মীদের ক্ষমতায়ন",
        problemTitle: "বাস্তব-বিশ্বের সমস্যা যা আমরা সমাধান করি",
        problems: {
          agricultural: {
            title: "কৃষি অ্যাপ্লিকেশন",
            description: "সবার জন্য আধুনিক কৃষি কৌশলগুলি অ্যাক্সেসযোগ্য করে তোলা।",
            items: [
              "কৃষকরা ইংরেজিতে লেখা আধুনিক কৃষি কৌশল বুঝতে পারেন না, যার ফলে উন্নত ফসল উৎপাদন এবং টেকসই কৃষি পদ্ধতি মিস করেন।",
              "ভাষা বাধার কারণে জটিল সরকারি প্রকল্প এবং ভর্তুকি অ্যাক্সেসযোগ্য থাকে না, যা কৃষকদের গুরুত্বপূর্ণ আর্থিক সহায়তা পেতে বাধা দেয়।",
              "পোকা এবং রোগ ব্যবস্থাপনা তথ্য স্থানীয় ভাষায় উপলব্ধ নয়, যার ফলে ফসল ক্ষতি এবং কৃষি উৎপাদনশীলতা হ্রাস পায়।",
              "আবহাওয়া-ভিত্তিক কৃষি পরামর্শ এবং জলবায়ু পরিবর্তন অভিযোজন কৌশল ইংরেজি না বলা কৃষকদের কাছে অ্যাক্সেসযোগ্য নয়।"
            ]
          },
          healthcare: {
            title: "স্বাস্থ্যসেবা চ্যালেঞ্জ",
            description: "গ্রামীণ স্বাস্থ্যকর্মীদের জন্য চিকিৎসা বিষয়বস্তু অনুবাদ",
            items: [
              "গ্রামীণ স্বাস্থ্যকর্মীরা ইংরেজিতে লেখা চিকিৎসা নির্দেশিকা বুঝতে পারেন না, যার ফলে ভুল চিকিৎসা এবং রোগীদের ঝুঁকি বাড়ে।",
              "জটিল চিকিৎসা পরিভাষা এবং ওষুধের নির্দেশাবলী স্থানীয় ভাষায় অনুবাদ না হওয়ায় রোগীরা ভুলভাবে ওষুধ গ্রহণ করে।",
              "সংক্রামক রোগ প্রতিরোধ এবং স্বাস্থ্য শিক্ষা প্রচারাভিযান ভাষা বাধার কারণে কার্যকর হয় না।",
              "মাতৃ এবং শিশু স্বাস্থ্যসেবা তথ্য গ্রামীণ মহিলাদের কাছে পৌঁছায় না, যার ফলে মাতৃ এবং শিশু মৃত্যুর হার বাড়ে।"
            ]
          },
          educational: {
            title: "শিক্ষা অ্যাপ্লিকেশন",
            description: "গ্রামীণ উন্নয়নের জন্য জ্ঞান বিস্তার",
            items: [
              "কৃষি এবং স্বাস্থ্য শিক্ষা প্রোগ্রাম ভাষা বাধার কারণে গ্রামীণ যুবকদের কাছে অ্যাক্সেসযোগ্য নয়।",
              "আধুনিক কৃষি এবং স্বাস্থ্য জ্ঞান ভাষা বাধার কারণে প্রজন্ম থেকে প্রজন্মে সঞ্চালিত হয় না।",
              "অনলাইন শিক্ষা সংস্থান এবং MOOC কোর্সগুলি স্থানীয় ভাষায় উপলব্ধ নয়, যার ফলে গ্রামীণ শিক্ষার্থীদের বঞ্চিত করে।",
              "কৃষি এবং স্বাস্থ্য বিষয়ে গবেষণা এবং সর্বোত্তম অনুশীলন ভাষা বাধার কারণে স্থানীয় সম্প্রদায়ের কাছে পৌঁছায় না।"
            ]
          }
        },
        solutionTitle: "আমাদের সমাধান",
        solutions: {
          aiPowered: {
            title: "AI-চালিত অনুবাদ",
            description: "আমাদের উন্নত AI প্রযুক্তি কৃষি এবং চিকিৎসা পরিভাষা প্রসঙ্গ বোঝে এবং সঠিক অনুবাদ প্রদান করে।",
            example: "ইংরেজি: 'Apply nitrogen fertilizer at 50kg per hectare'\nবাংলা: 'প্রতি হেক্টরে ৫০ কেজি নাইট্রোজেন সার প্রয়োগ করুন'"
          },
          localLanguages: {
            title: "স্থানীয় ভাষা সমর্থন",
            description: "আমরা ১০+ ভারতীয় ভাষায় অনুবাদ প্রদান করি, যাতে কোনও কৃষক বা স্বাস্থ্যকর্মী পিছিয়ে না থাকে।",
            example: "বাংলা, হিন্দি, তামিল, তেলুগু, মারাঠি, গুজরাটি, ওড়িয়া, পাঞ্জাবি, কন্নড়, মালয়ালম"
          },
          realTime: {
            title: "রিয়েল-টাইম অনুবাদ",
            description: "আমাদের API তাত্ক্ষণিক অনুবাদ প্রদান করে, যাতে ক্ষেত্রের কাজে ব্যবহার করা যায়।",
            example: "মাত্র কয়েক সেকেন্ডে ১০০০+ শব্দ অনুবাদ করুন"
          },
          contextAware: {
            title: "প্রসঙ্গ-সচেতন অনুবাদ",
            description: "আমাদের AI কৃষি এবং চিকিৎসা প্রসঙ্গ বোঝে, যাতে সঠিক এবং প্রাসঙ্গিক অনুবাদ নিশ্চিত করে।",
            example: "কৃষি: 'crop rotation' → 'ফসল পর্যায়ক্রম'\nচিকিৎসা: 'hypertension' → 'উচ্চ রক্তচাপ'"
          }
        },
        impact: {
          title: "আমাদের প্রভাব",
          stories: [
            {
              title: "কৃষি উৎপাদন বৃদ্ধি",
              description: "সঠিক তথ্য অ্যাক্সেসের মাধ্যমে কৃষকরা তাদের ফসল উৎপাদন ২০-৩০% বাড়াতে পারেন।",
              example: "উত্তর প্রদেশের কৃষকরা সঠিক সার ব্যবহারের মাধ্যমে ধান উৎপাদন ২৫% বাড়িয়েছেন।"
            },
            {
              title: "স্বাস্থ্যসেবা উন্নতি",
              description: "স্থানীয় ভাষায় তথ্য প্রদানের মাধ্যমে গ্রামীণ স্বাস্থ্যসেবা ৪০% উন্নত হয়েছে।",
              example: "বিহারের গ্রামীণ স্বাস্থ্যকর্মীরা সঠিক চিকিৎসা তথ্য প্রদানের মাধ্যমে শিশু মৃত্যুর হার ৩৫% কমিয়েছেন।"
            },
            {
              title: "অর্থনৈতিক উন্নয়ন",
              description: "ভাষা বাধা দূর করে কৃষকরা সরকারি প্রকল্প এবং ভর্তুকি অ্যাক্সেস করতে পারেন।",
              example: "মহারাষ্ট্রের কৃষকরা সঠিক তথ্যের মাধ্যমে PM-KISAN ভর্তুকি প্রাপ্ত করেছেন।"
            },
            {
              title: "জ্ঞান স্থানান্তর",
              description: "আধুনিক কৃষি এবং স্বাস্থ্য জ্ঞান প্রজন্ম থেকে প্রজন্মে সঞ্চালিত হয়।",
              example: "কর্ণাটকের তরুণ কৃষকরা স্থানীয় ভাষায় শিক্ষা সামগ্রী ব্যবহার করে টেকসই কৃষি অনুশীলন গ্রহণ করেছেন।"
            }
          ]
        }
      },
      features: {
        title: "মূল বৈশিষ্ট্য এবং ব্যবহারের ক্ষেত্রে",
        subtitle: "বাস্তব সমস্যা সমাধান করে এমন ব্যবহারিক অ্যাপ্লিকেশন",
        categories: {
          agricultural: {
            title: "কৃষি অ্যাপ্লিকেশন",
            description: "সবার জন্য আধুনিক কৃষি কৌশলগুলি অ্যাক্সেসযোগ্য করে তোলা।",
            items: [
              {
                title: "ফসলের রোগ ব্যবস্থাপনা",
                description: "ছত্রাক সংক্রমণ চিকিৎসা, কীটনাশক প্রয়োগের নির্দেশিকা এবং জৈব রোগ নিয়ন্ত্রণ পদ্ধতি স্থানীয় ভাষায় অনুবাদ করুন।",
                example: "পাঞ্জাবের একজন কৃষক এখন পাঞ্জাবিতে পাউডারি মিলডিউ চিকিৎসার প্রোটোকল বুঝতে পারেন, যা তার ₹৫০,০০০ মূল্যের গমের ফসল বাঁচিয়েছে।"
              },
              {
                title: "আধুনিক কৃষি কৌশল",
                description: "নির্ভুল কৃষি, হাইড্রোপনিক্স এবং উল্লম্ব চাষের নির্দেশিকা ইংরেজি থেকে আঞ্চলিক ভাষায় রূপান্তর করুন।",
                example: "ঝাড়খণ্ডের আদিবাসী কৃষকরা হিন্দিতে ড্রিপ সেচ কৌশল শিখেছেন, যা জলের দক্ষতা ৬০% বৃদ্ধি করেছে।"
              },
              {
                title: "সরকারি ঋণের তথ্য",
                description: "পিএম-কিষাণ, মৃত্তিকা স্বাস্থ্য কার্ড কর্মসূচি এবং কৃষি ভর্তুকির তথ্য স্থানীয় ভাষায় উপলব্ধ করুন।",
                example: "তামিলনাড়ুর কৃষকরা এখন তামিল ভাষায় প্রধানমন্ত্রী ফসল বীমা যোজনার সুবিধাগুলি বোঝেন এবং গ্রহণ করেন।"
              },
              {
                title: "বাজার বুদ্ধিমত্তা",
                description: "পণ্যের মূল্যের প্রবণতা, রপ্তানি মানের মান এবং বাজার সংযোগের তথ্য অনুবাদ করুন।",
                example: "মহারাষ্ট্রের আঙ্গুর কৃষকরা মারাঠিতে বিশ্বব্যাপী রপ্তানি মান অ্যাক্সেস করেন, যা তাদের আন্তর্জাতিক বাজারে প্রবেশাধিকার উন্নত করে।"
              }
            ]
          },
          healthcare: {
            title: "স্বাস্থ্যসেবা অ্যাপ্লিকেশন",
            description: "গ্রামীণ স্বাস্থ্যকর্মীদের জন্য চিকিৎসা বিষয়বস্তু অনুবাদ",
            items: [
              {
                title: "চিকিৎসা প্রেসক্রিপশন",
                description: "জটিল চিকিৎসা প্রেসক্রিপশন, ওষুধের মিথস্ক্রিয়া এবং ডোজ নির্দেশাবলী স্থানীয় ভাষায় অনুবাদ করুন।",
                example: "রাজস্থানের একজন আশা কর্মী রাজস্থানিতে শিশুদের জন্য অ্যান্টিবায়োটিক ওষুধের নিয়ম ব্যাখ্যা করেন, যা চিকিৎসার নিয়ম মেনে চলা উন্নত করে।"
              },
              {
                title: "রোগ প্রতিরোধ",
                description: "টিকা সময়সূচী, মহামারী ব্যবস্থাপনা প্রোটোকল এবং স্বাস্থ্য শিক্ষা সামগ্রী রূপান্তর করুন।",
                example: "কোভিড-১৯ এর সময়, স্বাস্থ্যকর্মীরা ১৫টি স্থানীয় ভাষায় প্রতিরোধের নির্দেশিকা বিতরণ করেছিলেন, যা ৫ কোটি মানুষের কাছে পৌঁছেছিল।"
              },
              {
                title: "মাতৃ ও শিশু স্বাস্থ্য",
                description: "প্রসবকালীন যত্ন, টিকা সময়সূচী এবং নবজাতকের যত্নের নির্দেশাবলী অনুবাদ করুন।",
                example: "পশ্চিমবঙ্গের মায়েরা বাংলায় সঠিক স্তন্যপান এবং পুষ্টির পরামর্শ পান, যা শিশু অপুষ্টির হার কমায়।"
              },
              {
                title: "মানসিক স্বাস্থ্য সহায়তা",
                description: "মানসিক স্বাস্থ্য সচেতনতা, পরামর্শ কৌশল এবং সহায়তার সংস্থান স্থানীয়ভাবে উপলব্ধ করুন।",
                example: "কেরালার গ্রামীণ সম্প্রদায় মালয়ালমে বিষণ্নতা স্ক্রীনিং সরঞ্জাম এবং মোকাবিলার কৌশলগুলি অ্যাক্সেস করে।"
              }
            ]
          },
          educational: {
            title: "শিক্ষামূলক অ্যাপ্লিকেশন",
            description: "গ্রামীণ উন্নয়নের জন্য জ্ঞান বিস্তার",
            items: [
              {
                title: "কৃষি প্রশিক্ষণ",
                description: "সম্প্রসারণ পরিষেবা সামগ্রী, প্রশিক্ষণ ম্যানুয়াল এবং সর্বোত্তম অনুশীলনের নির্দেশিকা অনুবাদ করুন।",
                example: "কৃষি বিজ্ঞান কেন্দ্রগুলি স্থানীয় ভাষায় কৃষক প্রশিক্ষণ কর্মসূচি পরিচালনা করে, যা অংশগ্রহণ ৩০০% বৃদ্ধি করে।"
              },
              {
                title: "আর্থিক সাক্ষরতা",
                description: "ব্যাঙ্কিং পরিষেবা, ঋণ আবেদন প্রক্রিয়া এবং আর্থিক পরিকল্পনার তথ্য রূপান্তর করুন।",
                example: "কর্ণাটকের মহিলা স্ব-সহায়তা গোষ্ঠীগুলি কন্নড় ভাষায় মাইক্রোফাইন্যান্স ধারণাগুলি শেখে, যা ঋণের ব্যবহার উন্নত করে।"
              },
              {
                title: "জলবায়ু অভিযোজন",
                description: "জলবায়ু-সহনশীল কৃষি কৌশল এবং দুর্যোগ ব্যবস্থাপনা প্রোটোকল অনুবাদ করুন।",
                example: "খরা-প্রবণ বুন্দেলখণ্ডের কৃষকরা বুন্দেলি উপভাষায় জলবায়ু-স্মার্ট কৃষি অনুশীলন গ্রহণ করে।"
              },
              {
                title: "টেকসই অনুশীলন",
                description: "জৈব চাষ, জল সংরক্ষণ এবং জীববৈচিত্র্য সংরক্ষণের তথ্য রূপান্তর করুন।",
                example: "ওড়িশার উপকূলীয় সম্প্রদায় ওড়িয়া ভাষায় টেকসই জলজ পালন অনুশীলন বাস্তবায়ন করে।"
              }
            ]
          }
        },
      },
      languages: {
        hi: "হিন্দি",
        bn: "বাংলা",
        te: "তেলুগু",
        mr: "মারাঠি",
        ta: "তামিল",
        gu: "গুজরাটি"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,

    interpolation: {
      escapeValue: false,
    },

    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

export default i18n;