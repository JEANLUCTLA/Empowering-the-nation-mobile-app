import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import Button from '../components/common/Button';
import Header from '../components/common/Header';
import { courses } from '../data/courses';

type CalculateFeesScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CalculateFees'>;

interface Props {
  navigation: CalculateFeesScreenNavigationProp;
}

const CalculateFeesScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedCourses, setSelectedCourses] = useState<Set<string>>(new Set());

  const toggleCourse = (courseId: string) => {
    const newSelected = new Set(selectedCourses);
    if (newSelected.has(courseId)) {
      newSelected.delete(courseId);
    } else {
      newSelected.add(courseId);
    }
    setSelectedCourses(newSelected);
  };

  const calculateTotal = () => {
    let subtotal = 0;
    selectedCourses.forEach(courseId => {
      const course = courses.find(c => c.id === courseId);
      if (course) {
        subtotal += course.price;
      }
    });

    let discountRate = 0;
    if (selectedCourses.size >= 4) discountRate = 0.15;
    else if (selectedCourses.size === 3) discountRate = 0.10;
    else if (selectedCourses.size === 2) discountRate = 0.05;

    const discountAmount = subtotal * discountRate;
    const total = subtotal - discountAmount;

    return { subtotal, discountRate, discountAmount, total };
  };

  const { subtotal, discountRate, discountAmount, total } = calculateTotal();

  return (
    <ScrollView style={styles.container}>
      <Header />
      
      <View style={styles.header}>
        <Text style={styles.title}>Get an Instant Quote</Text>
        <Text style={styles.subtitle}>Select your courses and see discounted pricing</Text>
      </View>

      <View style={styles.calculator}>
        <View style={styles.courseSelector}>
          <Text style={styles.sectionTitle}>6-Month Courses (R1500 each)</Text>
          {courses.filter(c => c.category === '6-month').map(course => (
            <TouchableOpacity
              key={course.id}
              style={[
                styles.courseCheckbox,
                selectedCourses.has(course.id) && styles.courseSelected
              ]}
              onPress={() => toggleCourse(course.id)}
            >
              <Text style={styles.checkboxText}>
                {selectedCourses.has(course.id) ? '✓ ' : '○ '}
                {course.title} - R{course.price}
              </Text>
            </TouchableOpacity>
          ))}

          <Text style={[styles.sectionTitle, { marginTop: 20 }]}>6-Week Courses (R750 each)</Text>
          {courses.filter(c => c.category === '6-week').map(course => (
            <TouchableOpacity
              key={course.id}
              style={[
                styles.courseCheckbox,
                selectedCourses.has(course.id) && styles.courseSelected
              ]}
              onPress={() => toggleCourse(course.id)}
            >
              <Text style={styles.checkboxText}>
                {selectedCourses.has(course.id) ? '✓ ' : '○ '}
                {course.title} - R{course.price}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.quoteSummary}>
          <Text style={styles.summaryTitle}>Your Quote Summary</Text>
          
          <View style={styles.quoteLine}>
            <Text>Selected Courses:</Text>
            <Text>{selectedCourses.size}</Text>
          </View>
          
          <View style={styles.quoteLine}>
            <Text>Subtotal:</Text>
            <Text>R{subtotal.toLocaleString()}.00</Text>
          </View>
          
          <View style={styles.quoteLine}>
            <Text>Discount:</Text>
            <Text>{(discountRate * 100)}% (R{discountAmount.toLocaleString()}.00)</Text>
          </View>
          
          <View style={styles.quoteTotal}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalAmount}>R{total.toLocaleString()}.00</Text>
          </View>

          <Text style={styles.discountInfo}>
            Discounts: 2 courses (5%), 3 courses (10%), 4+ courses (15%)
          </Text>

          <Button 
            title="Enroll Now" 
            onPress={() => navigation.navigate('Contact')}
            style={styles.enrollButton}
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
  calculator: {
    padding: 20,
  },
  courseSelector: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a5f',
    marginBottom: 15,
  },
  courseCheckbox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  courseSelected: {
    borderColor: '#f6ad55',
    backgroundColor: 'rgba(246, 173, 85, 0.1)',
  },
  checkboxText: {
    fontSize: 16,
    color: '#2d3748',
  },
  quoteSummary: {
    backgroundColor: '#e6f2ff',
    padding: 20,
    borderRadius: 10,
    borderTopWidth: 4,
    borderTopColor: '#f6ad55',
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e3a5f',
    textAlign: 'center',
    marginBottom: 20,
  },
  quoteLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    borderStyle: 'dashed',
  },
  quoteTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 2,
    borderTopColor: '#f6ad55',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a5f',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a5f',
  },
  discountInfo: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 15,
    fontStyle: 'italic',
  },
  enrollButton: {
    marginTop: 20,
    width: '100%',
  },
});

export default CalculateFeesScreen;