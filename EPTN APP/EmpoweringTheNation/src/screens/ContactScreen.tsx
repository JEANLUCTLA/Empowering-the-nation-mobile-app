import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Button from '../components/common/Button';
import Header from '../components/common/Header';
import { courses } from '../data/courses';

interface Props {
  navigation: any;
}

const ContactScreen: React.FC<Props> = ({ navigation }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    courseInterest: '',
    message: ''
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    Alert.alert('Thank You!', 'Your message has been sent. We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      courseInterest: '',
      message: ''
    });
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <ScrollView style={styles.container}>
      <Header />
      
      <View style={styles.header}>
        <Text style={styles.title}>Contact Us</Text>
        <Text style={styles.subtitle}>Get in touch with our team for more information</Text>
      </View>

      <View style={styles.contactContainer}>
        <View style={styles.contactInfo}>
          <Text style={styles.contactTitle}>Get In Touch</Text>
          
          <View style={styles.contactDetail}>
            <Text style={styles.contactLabel}>Address:</Text>
            <Text style={styles.contactText}>
              123 Empowerment Street, Johannesburg, South Africa
            </Text>
          </View>
          
          <View style={styles.contactDetail}>
            <Text style={styles.contactLabel}>Phone:</Text>
            <Text style={styles.contactText}>+27 11 123 4567</Text>
          </View>
          
          <View style={styles.contactDetail}>
            <Text style={styles.contactLabel}>Email:</Text>
            <Text style={styles.contactText}>info@empoweringthenation.org.za</Text>
          </View>
          
          <View style={styles.contactDetail}>
            <Text style={styles.contactLabel}>Hours:</Text>
            <Text style={styles.contactText}>Monday - Friday: 8:00 AM - 5:00 PM</Text>
          </View>

          <View style={styles.socialLinks}>
            <Text style={styles.socialTitle}>Follow Us:</Text>
            <View style={styles.socialIcons}>
              <Text style={styles.socialIcon}>Facebook</Text>
              <Text style={styles.socialIcon}>Twitter</Text>
              <Text style={styles.socialIcon}>Instagram</Text>
              <Text style={styles.socialIcon}>LinkedIn</Text>
            </View>
          </View>
        </View>

        <View style={styles.contactForm}>
          <Text style={styles.formTitle}>Send us a Message</Text>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              value={formData.name}
              onChangeText={(text) => updateFormData('name', text)}
              placeholder="Enter your full name"
            />
          </View>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>Email Address *</Text>
            <TextInput
              style={styles.input}
              value={formData.email}
              onChangeText={(text) => updateFormData('email', text)}
              placeholder="Enter your email"
              keyboardType="email-address"
            />
          </View>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={formData.phone}
              onChangeText={(text) => updateFormData('phone', text)}
              placeholder="Enter your phone number"
              keyboardType="phone-pad"
            />
          </View>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>Course Interest</Text>
            <View style={styles.picker}>
              <Text style={styles.pickerText}>
                {formData.courseInterest || 'Select a course'}
              </Text>
            </View>
            <ScrollView style={styles.courseOptions}>
              {courses.map(course => (
                <TouchableOpacity
                  key={course.id}
                  style={styles.courseOption}
                  onPress={() => updateFormData('courseInterest', course.title)}
                >
                  <Text style={styles.courseOptionText}>{course.title}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>Message *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.message}
              onChangeText={(text) => updateFormData('message', text)}
              placeholder="Enter your message"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>
          
          <Button 
            title="Send Message" 
            onPress={handleSubmit}
            style={styles.submitButton}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7fafc',
  },
  header: {
    backgroundColor: '#1e3a5f',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#faf089',
    textAlign: 'center',
  },
  contactContainer: {
    padding: 20,
  },
  contactInfo: {
    backgroundColor: '#2c5282',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  contactTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#faf089',
    marginBottom: 20,
  },
  contactDetail: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  contactLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#faf089',
    marginRight: 10,
    width: 70,
  },
  contactText: {
    fontSize: 14,
    color: '#fff',
    flex: 1,
  },
  socialLinks: {
    marginTop: 20,
  },
  socialTitle: {
    fontSize: 16,
    color: '#faf089',
    marginBottom: 10,
  },
  socialIcons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  socialIcon: {
    fontSize: 12,
    color: '#fff',
    backgroundColor: '#1e3a5f',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  contactForm: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    borderTopWidth: 4,
    borderTopColor: '#f6ad55',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e3a5f',
    marginBottom: 20,
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1e3a5f',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 12,
    backgroundColor: '#fff',
  },
  pickerText: {
    fontSize: 16,
    color: '#2d3748',
  },
  courseOptions: {
    maxHeight: 150,
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
  },
  courseOption: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  courseOptionText: {
    fontSize: 14,
    color: '#2d3748',
  },
  submitButton: {
    marginTop: 10,
  },
});

export default ContactScreen;