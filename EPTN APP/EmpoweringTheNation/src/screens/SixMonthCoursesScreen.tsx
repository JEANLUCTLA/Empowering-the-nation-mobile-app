import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import Header from '../components/common/Header';
import CourseCard from '../components/common/CourseCard';
import { courses } from '../data/courses';

interface Props {
  navigation: any;
}

const SixMonthCoursesScreen: React.FC<Props> = ({ navigation }) => {
  const sixMonthCourses = courses.filter(course => course.category === '6-month');

  return (
    <ScrollView style={styles.container}>
      <Header />
      
      <View style={styles.header}>
        <Text style={styles.title}>6-Month Courses</Text>
        <Text style={styles.subtitle}>Comprehensive training programs for in-depth skill development</Text>
      </View>

      <View style={styles.coursesContainer}>
        {sixMonthCourses.map(course => (
          <CourseCard
            key={course.id}
            course={course}
            onPress={() => navigation.navigate('CourseDetails', { courseId: course.id })}
          />
        ))}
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
  coursesContainer: {
    padding: 10,
  },
});

export default SixMonthCoursesScreen;