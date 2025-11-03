import React from 'react';
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import Button from '../components/common/Button';
import Header from '../components/common/Header';


type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <Header />
      
      {/* Hero Section */}
      <View style={styles.hero}>
        <Image 
          source={require('../../assets/images/heroP.jpeg')} 
          style={styles.heroImage}
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>Upskilling Domestic Workers & Gardeners</Text>
          <Text style={styles.heroText}>
            Empowering the Nation provides quality training to help domestic workers and 
            gardeners become more marketable, command higher pay, or start their own businesses.
          </Text>
          <View style={styles.heroButtons}>
            <Button 
              title="6-Month Courses" 
              onPress={() => navigation.navigate('SixMonthCourses')}
              style={styles.heroButton}
            />
            <Button 
              title="6-Week Courses" 
              onPress={() => navigation.navigate('SixWeekCourses')}
              variant="outline"
              style={styles.heroButton}
            />
          </View>
        </View>
      </View>

      {/* Programs Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Training Programs</Text>
        
        <View style={styles.programCard}>
          <Text style={styles.programIcon}>📅</Text>
          <Text style={styles.programTitle}>6-Month Courses</Text>
          <Text style={styles.programDescription}>
            Comprehensive training programs for in-depth skill development
          </Text>
          <Text style={styles.courseList}>• First Aid - R1500</Text>
          <Text style={styles.courseList}>• Sewing - R1500</Text>
          <Text style={styles.courseList}>• Landscaping - R1500</Text>
          <Text style={styles.courseList}>• Life Skills - R1500</Text>
          <Button 
            title="View All Courses" 
            onPress={() => navigation.navigate('SixMonthCourses')}
            style={styles.programButton}
          />
        </View>

        <View style={styles.programCard}>
          <Text style={styles.programIcon}>⏱️</Text>
          <Text style={styles.programTitle}>6-Week Courses</Text>
          <Text style={styles.programDescription}>
            Short courses for quick skill acquisition
          </Text>
          <Text style={styles.courseList}>• Child Minding - R750</Text>
          <Text style={styles.courseList}>• Cooking - R750</Text>
          <Text style={styles.courseList}>• Garden Maintenance - R750</Text>
          <Button 
            title="View All Courses" 
            onPress={() => navigation.navigate('SixWeekCourses')}
            style={styles.programButton}
          />
        </View>
      </View>

      {/* Mission Section */}
      <View style={styles.missionSection}>
        <Text style={styles.missionTitle}>Our Mission</Text>
        <Text style={styles.missionText}>
          Empowering the Nation was founded to provide quality skills training specifically 
          for domestic workers and gardeners. Our mission is to upskill these essential workers, 
          making them more marketable, enabling them to command higher pay, or helping them 
          start their own small businesses.
        </Text>
        <Text style={styles.missionText}>
          We believe that by empowering individuals with practical skills and knowledge, 
          we can help build a stronger, more self-sufficient nation.
        </Text>
        <Button 
          title="Get Started Today" 
          onPress={() => navigation.navigate('Contact')}
          style={styles.missionButton}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7fafc',
  },
  hero: {
    position: 'relative',
    height: 400,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(30, 58, 95, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  heroText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  heroButtons: {
    width: '100%',
    alignItems: 'center',
  },
  heroButton: {
    width: '80%',
    marginVertical: 5,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e3a5f',
    textAlign: 'center',
    marginBottom: 20,
  },
  programCard: {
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
    alignItems: 'center',
  },
  programIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  programTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a5f',
    marginBottom: 10,
  },
  programDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 20,
  },
  courseList: {
    fontSize: 14,
    color: '#2d3748',
    marginBottom: 5,
    alignSelf: 'flex-start',
  },
  programButton: {
    marginTop: 15,
    width: '100%',
  },
  missionSection: {
    backgroundColor: '#1e3a5f',
    padding: 20,
    margin: 20,
    borderRadius: 10,
  },
  missionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#faf089',
    marginBottom: 15,
    textAlign: 'center',
  },
  missionText: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 15,
    lineHeight: 20,
    textAlign: 'center',
  },
  missionButton: {
    backgroundColor: '#f6ad55',
    marginTop: 10,
  },
});

export default HomeScreen;