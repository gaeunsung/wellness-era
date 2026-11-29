import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput } from 'react-native';
import styled from 'styled-components/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../theme/colors';

// --- Styled Components ---

const Container = styled.View`
  flex: 1;
  background-color: ${COLORS.LavenderFog};
  padding: 20px;
  padding-bottom: 0px; 
`;

const Header = styled.View`
  margin-top: 40px;
  margin-bottom: 20px;
`;

const Title = styled.Text`
  font-size: 28px;
  font-weight: 700;
  color: ${COLORS.Ganache};
`;

const Subtitle = styled.Text`
  font-size: 16px;
  color: ${COLORS.Ganache};
  opacity: 0.7;
  margin-top: 5px;
`;

const SearchContainer = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: ${COLORS.Eggshell};
  padding: 10px 15px;
  border-radius: 25px;
  margin-bottom: 20px;
  box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.05);
`;

const SearchInput = styled.TextInput`
  flex: 1;
  margin-left: 10px;
  color: ${COLORS.Ganache};
  font-size: 16px;
`;

const ClassCard = styled.TouchableOpacity`
  background-color: ${COLORS.Eggshell};
  border-radius: 15px;
  margin-bottom: 15px;
  padding: 15px;
  flex-direction: row;
  align-items: center;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.08); 
  elevation: 3;
`;

const ClassImagePlaceholder = styled.View`
  width: 70px;
  height: 70px;
  border-radius: 10px;
  background-color: ${COLORS.MutedTeal};
  justify-content: center;
  align-items: center;
  margin-right: 15px;
`;

const ClassInfo = styled.View`
  flex: 1;
`;

const ClassTitle = styled.Text`
  font-size: 18px;
  font-weight: 600;
  color: ${COLORS.Ganache};
  margin-bottom: 4px;
`;

const ClassMetaRow = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 4px;
`;

const ClassMetaText = styled.Text`
  font-size: 14px;
  color: #666;
  margin-right: 10px;
`;

const InstructorText = styled.Text`
  font-size: 14px;
  color: ${COLORS.BurntPeach};
  font-weight: 500;
`;

// --- Mock Data ---

const CLASSES_DATA = [
  {
    id: '1',
    title: 'Morning Vinyasa',
    duration: '60 min',
    difficulty: 'Intermediate',
    instructor: 'Sarah K.',
    icon: 'sunny-outline',
  },
  {
    id: '2',
    title: 'Deep Sleep Yoga Nidra',
    duration: '45 min',
    difficulty: 'Beginner',
    instructor: 'Ryan T.',
    icon: 'moon-outline',
  },
  {
    id: '3',
    title: 'Power Core Flow',
    duration: '50 min',
    difficulty: 'Advanced',
    instructor: 'Jessica M.',
    icon: 'flame-outline',
  },
  {
    id: '4',
    title: 'Prenatal Gentle Stretch',
    duration: '40 min',
    difficulty: 'Beginner',
    instructor: 'Amelia R.',
    icon: 'heart-outline',
  },
  {
    id: '5',
    title: 'Hatha Balance',
    duration: '60 min',
    difficulty: 'Intermediate',
    instructor: 'David L.',
    icon: 'body-outline',
  },
];

// --- Component ---

const ClassesScreen: React.FC = () => {
  const [searchText, setSearchText] = useState('');

  const renderItem = ({ item }: { item: typeof CLASSES_DATA[0] }) => (
    <ClassCard>
      <ClassImagePlaceholder>
        <Icon name={item.icon} size={30} color={COLORS.Eggshell} />
      </ClassImagePlaceholder>
      <ClassInfo>
        <ClassTitle>{item.title}</ClassTitle>
        <ClassMetaRow>
          <Icon name="time-outline" size={14} color="#666" style={{ marginRight: 4 }} />
          <ClassMetaText>{item.duration}</ClassMetaText>
          <Icon name="barbell-outline" size={14} color="#666" style={{ marginRight: 4 }} />
          <ClassMetaText>{item.difficulty}</ClassMetaText>
        </ClassMetaRow>
        <InstructorText>with {item.instructor}</InstructorText>
      </ClassInfo>
      <Icon name="chevron-forward" size={20} color={COLORS.Ganache} />
    </ClassCard>
  );

  return (
    <Container>
      <Header>
        <Title>Explore Classes</Title>
        <Subtitle>Find the perfect session for you</Subtitle>
      </Header>

      <SearchContainer>
        <Icon name="search-outline" size={20} color={COLORS.Ganache} />
        <SearchInput 
          placeholder="Search for a class..." 
          placeholderTextColor="#999"
          value={searchText}
          onChangeText={setSearchText}
        />
      </SearchContainer>

      <FlatList
        data={CLASSES_DATA}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </Container>
  );
};

export default ClassesScreen;
