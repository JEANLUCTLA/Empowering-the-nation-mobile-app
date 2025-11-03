import React from 'react';
import { ScrollView, View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { courses } from '../data/courses';

const { height: screenHeight } = Dimensions.get('window');

type CourseDetailsScreenRouteProp = RouteProp<RootStackParamList, 'CourseDetails'>;

interface Props {
  route: CourseDetailsScreenRouteProp;
  navigation: any;
}

const CourseDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { courseId } = route.params;
  const course = courses.find(c => c.id === courseId);

  if (!course) {
    return (
      <View style={styles.container}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundTitle}>Course Not Found</Text>
          <Text style={styles.notFoundText}>
            The course you're looking for doesn't exist or has been moved.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={true}
      bounces={true}
    >
      <View style={styles.courseHeader}>
        <Image source={course.image} style={styles.courseImage} />
        <View style={styles.courseInfo}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <View style={styles.courseMeta}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Duration:</Text>
              <Text style={styles.metaText}>{course.duration}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Price:</Text>
              <Text style={styles.metaText}>R{course.price}</Text>
            </View>
          </View>
          <Text style={styles.coursePurpose}>
            <Text style={styles.purposeLabel}>Purpose: </Text>
            {course.purpose}
          </Text>
        </View>
      </View>

      <View style={styles.courseContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Content</Text>
          {course.modules.map((module, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listText}>{module}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What You'll Learn</Text>
          {course.outcomes.map((outcome, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listText}>{outcome}</Text>
            </View>
          ))}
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
  notFound: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 300,
  },
  notFoundTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a5f',
    marginBottom: 15,
  },
  notFoundText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  courseHeader: {
    backgroundColor: '#fff',
    padding: 20,
    margin: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderTopWidth: 4,
    borderTopColor: '#f6ad55',
    alignItems: 'center',
  },
  courseImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  courseInfo: {
    width: '100%',
    alignItems: 'center',
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a5f',
    marginBottom: 15,
    textAlign: 'center',
  },
  courseMeta: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 15,
    paddingVertical: 10,
    backgroundColor: '#f0f4f8',
    borderRadius: 8,
  },
  metaItem: {
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  metaText: {
    fontSize: 16,
    color: '#1e3a5f',
    fontWeight: 'bold',
  },
  coursePurpose: {
    fontSize: 16,
    color: '#2d3748',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  purposeLabel: {
    fontWeight: 'bold',
    color: '#1e3a5f',
  },
  courseContent: {
    padding: 20,
    paddingBottom: 100,
  },
  section: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderTopWidth: 4,
    borderTopColor: '#f6ad55',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e3a5f',
    marginBottom: 15,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  bullet: {
    color: '#f6ad55',
    fontWeight: 'bold',
    marginRight: 10,
    fontSize: 16,
  },
  listText: {
    fontSize: 14,
    color: '#2d3748',
    flex: 1,
    lineHeight: 20,
  },
});

export default CourseDetailsScreen;