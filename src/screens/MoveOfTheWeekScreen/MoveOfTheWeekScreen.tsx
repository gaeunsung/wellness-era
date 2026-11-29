import React from 'react';
import { ScrollView } from 'react-native';
import styled from 'styled-components/native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../theme/colors';
import PoseAnatomyCard from '../../components/PoseAnatomyCard';
import { POSES } from '../../data/poseData';

const Container = styled.View`
  flex: 1;
  background-color: ${COLORS.LavenderFog};
`;

const Header = styled.View`
  flex-direction: row;
  align-items: center;
  padding: 50px 20px 20px 20px;
  background-color: ${COLORS.LavenderFog};
`;

const BackButton = styled.TouchableOpacity`
  padding: 10px;
  margin-right: 15px;
`;

const Title = styled.Text`
  font-size: 24px;
  font-weight: 700;
  color: ${COLORS.Ganache};
`;

const MoveOfTheWeekScreen = () => {
  const navigation = useNavigation();

  // For demo purposes, showing the first pose in the library
  const featuredPose = POSES[0];

  return (
    <Container>
      <Header>
        <BackButton onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={COLORS.Ganache} />
        </BackButton>
        <Title>Move of the Week</Title>
      </Header>

      <ScrollView showsVerticalScrollIndicator={false}>
        <PoseAnatomyCard pose={featuredPose} />
      </ScrollView>
    </Container>
  );
};

export default MoveOfTheWeekScreen;
