import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, FlatList, TextInput } from 'react-native';
import styled from 'styled-components/native';
import { COLORS } from '../../theme/colors';
import { POSES } from '../../data/poseData';
import { Pose, SequenceStep } from '../../types/types';
import PoseAnatomyCard from '../../components/PoseAnatomyCard';
import Ionicons from 'react-native-vector-icons/Ionicons';

// --- Styled Components ---

const Container = styled.View`
  flex: 1;
  background-color: ${COLORS.LavenderFog};
`;

const Header = styled.View`
  padding: 50px 20px 20px 20px;
`;

const Title = styled.Text`
  font-size: 28px;
  font-weight: 700;
  color: ${COLORS.Ganache};
`;

const Subtitle = styled.Text`
  font-size: 14px;
  color: ${COLORS.Ganache};
  opacity: 0.7;
  margin-top: 4px;
`;

// Preview Section (Top 40%)
const PreviewSection = styled.View`
  height: 350px;
  background-color: ${COLORS.Eggshell};
  border-bottom-left-radius: 30px;
  border-bottom-right-radius: 30px;
  overflow: hidden;
`;

const EmptyPreview = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

const EmptyText = styled.Text`
  font-size: 16px;
  color: ${COLORS.Ganache};
  opacity: 0.5;
  font-style: italic;
`;

// Timeline Section (Middle)
const TimelineSection = styled.View`
  padding: 20px;
  border-bottom-width: 2px;
  border-bottom-color: ${COLORS.Eggshell};
`;

const SectionLabel = styled.Text`
  font-size: 14px;
  font-weight: 600;
  color: ${COLORS.MutedTeal};
  text-transform: uppercase;
  margin-bottom: 12px;
  letter-spacing: 1px;
`;

const TimelineCard = styled.TouchableOpacity<{ isSelected: boolean }>`
  background-color: ${props => props.isSelected ? COLORS.BurntPeach : COLORS.Eggshell};
  border-radius: 12px;
  padding: 12px;
  margin-right: 10px;
  width: 120px;
  border-width: 2px;
  border-color: ${props => props.isSelected ? COLORS.BurntPeach : COLORS.LavenderFog};
`;

const TimelineCardText = styled.Text<{ isSelected: boolean }>`
  font-size: 14px;
  font-weight: 600;
  color: ${props => props.isSelected ? COLORS.Eggshell : COLORS.Ganache};
  margin-bottom: 4px;
`;

const TimelineDuration = styled.Text<{ isSelected: boolean }>`
  font-size: 12px;
  color: ${props => props.isSelected ? COLORS.Eggshell : COLORS.Ganache};
  opacity: 0.7;
`;

// Library Section (Bottom)
const LibrarySection = styled.View`
  flex: 1;
  padding: 20px;
`;

const SearchContainer = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: ${COLORS.Eggshell};
  border-radius: 10px;
  padding: 10px 15px;
  margin-bottom: 15px;
`;

const SearchInput = styled.TextInput`
  flex: 1;
  font-size: 16px;
  color: ${COLORS.Ganache};
  margin-left: 10px;
`;

const PoseLibraryCard = styled.TouchableOpacity`
  background-color: ${COLORS.Eggshell};
  border-radius: 15px;
  padding: 15px;
  margin-bottom: 12px;
  flex-direction: row;
  align-items: center;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
`;

const PoseInfo = styled.View`
  flex: 1;
`;

const PoseNameKr = styled.Text`
  font-size: 16px;
  font-weight: 600;
  color: ${COLORS.Ganache};
  margin-bottom: 3px;
`;

const PoseNameEn = styled.Text`
  font-size: 13px;
  color: ${COLORS.Ganache};
  opacity: 0.6;
`;

const AddButton = styled.View`
  background-color: ${COLORS.BurntPeach};
  width: 36px;
  height: 36px;
  border-radius: 18px;
  justify-content: center;
  align-items: center;
`;

const AddButtonText = styled.Text`
  color: ${COLORS.Eggshell};
  font-size: 24px;
  font-weight: bold;
`;

const FinishButton = styled.TouchableOpacity`
    background-color: ${COLORS.MutedTeal};
    padding: 12px;
    border-radius: 12px;
    align-items: center;
    margin-top: 15px;
`;

const FinishButtonText = styled.Text`
    color: ${COLORS.Eggshell};
    font-weight: 600;
    font-size: 16px;
`;

// --- Main Component ---

import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// --- Main Component ---

// --- Main Component ---

const SequenceBuilderScreen = () => {
  const navigation = useNavigation<any>(); // Using any for MVP speed, ideally StackNavigationProp

  const [sequence, setSequence] = useState<SequenceStep[]>([]);
  const [selectedStepIndex, setSelectedStepIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const addToSequence = (pose: Pose) => {
    const newStep: SequenceStep = {
      id: `step-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      poseId: pose.id,
      duration: 30, // Default 30 seconds
      notes: '',
    };
    setSequence([...sequence, newStep]);
  };

  const getSelectedPose = (): Pose | null => {
    if (selectedStepIndex !== null && sequence[selectedStepIndex]) {
      const stepPoseId = sequence[selectedStepIndex].poseId;
      return POSES.find(p => p.id === stepPoseId) || null;
    }
    return null;
  };

  const renderTimelineItem = ({ item, index }: { item: SequenceStep; index: number }) => {
    const pose = POSES.find(p => p.id === item.poseId);
    if (!pose) return null;

    return (
      <TimelineCard
        isSelected={selectedStepIndex === index}
        onPress={() => setSelectedStepIndex(index)}
      >
        <TimelineCardText isSelected={selectedStepIndex === index}>
          {pose.names.kr}
        </TimelineCardText>
        <TimelineDuration isSelected={selectedStepIndex === index}>
          {item.duration}초
        </TimelineDuration>
      </TimelineCard>
    );
  };

  const renderLibraryItem = ({ item }: { item: Pose }) => (
    <PoseLibraryCard onPress={() => addToSequence(item)}>
      <PoseInfo>
        <PoseNameKr>{item.names.kr}</PoseNameKr>
        <PoseNameEn>{item.names.en}</PoseNameEn>
      </PoseInfo>
      <AddButton>
        <AddButtonText>+</AddButtonText>
      </AddButton>
    </PoseLibraryCard>
  );

  const filteredPoses = POSES.filter(pose =>
    pose.names.kr.includes(searchQuery) ||
    pose.names.en.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedPose = getSelectedPose();

  return (
    <Container>
      {/* Header */}
      <Header>
        <Title>Sequence Builder</Title>
        <Subtitle>나만의 요가 시퀀스를 만들어보세요</Subtitle>
      </Header>

      {/* Preview Area */}
      <PreviewSection>
        {selectedPose ? (
          <ScrollView showsVerticalScrollIndicator={false}>
            <PoseAnatomyCard pose={selectedPose} />
          </ScrollView>
        ) : (
          <EmptyPreview>
            <EmptyText>타임라인에서 포즈를 선택하세요</EmptyText>
          </EmptyPreview>
        )}
      </PreviewSection>

      {/* Timeline */}
      <TimelineSection>
        <SectionLabel>My Sequence ({sequence.length} poses)</SectionLabel>
        {sequence.length > 0 ? (
          <FlatList
            horizontal
            data={sequence}
            renderItem={renderTimelineItem}
            keyExtractor={(item, index) => `${item.poseId}-${index}`}
            showsHorizontalScrollIndicator={false}
          />
        ) : (
          <EmptyText>아래에서 포즈를 추가해보세요</EmptyText>
        )}
        {sequence.length > 0 && (
          <FinishButton onPress={() => navigation.navigate('MindfulLog', { practicedSequence: sequence })}>
            <FinishButtonText>수련 완료</FinishButtonText>
          </FinishButton>
        )}
      </TimelineSection>

      {/* Pose Library */}
      <LibrarySection>
        <SectionLabel>Pose Library</SectionLabel>
        <SearchContainer>
          <Ionicons name="search" size={20} color={COLORS.Ganache} />
          <SearchInput
            placeholder="자세 검색 (이름, 영어 명칭)"
            placeholderTextColor={COLORS.Ganache + '80'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </SearchContainer>
        <FlatList
          data={filteredPoses}
          renderItem={renderLibraryItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
        />
      </LibrarySection>
    </Container>
  );
};

export default SequenceBuilderScreen;
