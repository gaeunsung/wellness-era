import React, { useState } from 'react';
import { ScrollView, Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import styled from 'styled-components/native'; // ✅ styled-components/native 로 수정
import { COLORS } from '../../theme/colors';

// --- 1. Styled Components 정의 (이전에 정의했던 모든 컴포넌트 포함) ---

const Container = styled(ScrollView)`
  flex: 1;
  background-color: ${COLORS.LavenderFog};
  padding-horizontal: 20px;
`;

import { useNavigation } from '@react-navigation/native'; // ⭐ Navigation Hook import
import { StackNavigationProp } from '@react-navigation/stack';

// 헤더 영역
const Header = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-top: 50px; 
  margin-bottom: 20px;
`;

// 사용자 정보
const UserInfo = styled.View`
  flex-direction: row;
  align-items: center;
`;

// GreetingText
const GreetingText = styled.Text`
  font-size: 16px;
  font-weight: 600;
  color: ${COLORS.Ganache};
`;

// 프로필 이미지 플레이스홀더 (View로 대체)
const ProfileImagePlaceholder = styled.View`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  margin-right: 10px;
  background-color: ${COLORS.MutedTeal}; 
`;

// 필터 태그 컨테이너
const FilterContainer = styled.View`
  flex-direction: row;
  margin-bottom: 30px;
`;

// 필터 태그 (버튼 역할)
const FilterTag = styled.TouchableOpacity<{ isSelected: boolean }>`
  background-color: ${props =>
    props.isSelected ? COLORS.ApricotCream : COLORS.Eggshell};
  padding: 8px 15px;
  border-radius: 20px;
  margin-right: 8px;
  border-width: 1px;
  border-color: ${props =>
    props.isSelected ? COLORS.BurntPeach : COLORS.LavenderFog};
`;

const FilterText = styled.Text<{ isSelected: boolean }>`
  color: ${COLORS.Ganache};
  font-weight: ${props => props.isSelected ? 'bold' : 'normal'};
  font-size: 13px;
`;

// 섹션 제목 
const SectionTitle = styled.Text`
  font-size: 24px;
  font-weight: 700;
  color: ${COLORS.Ganache};
  margin-bottom: 20px;
`;

// 추천 클래스 카드 컨테이너
const PicksContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 30px;
`;

const ClassCard = styled.TouchableOpacity`
  background-color: ${COLORS.Eggshell};
  width: 48%; 
  border-radius: 15px;
  padding: 10px;
  box-shadow: 0px 5px 10px rgba(0, 0, 0, 0.1); 
`;

// 클래스 이미지 플레이스홀더 (View로 대체)
const ClassImagePlaceholder = styled.View`
  width: 100%;
  height: 150px;
  border-radius: 10px;
  margin-bottom: 8px;
  background-color: #DDD; 
`;

const ClassTitle = styled.Text`
  font-size: 15px;
  font-weight: 600;
  color: ${COLORS.Ganache};
`;

const ClassSubtitle = styled.Text`
  font-size: 12px;
  color: #777;
  margin-top: 2px;
`;


// --- 2. 메인 컴포넌트 (HomeScreen) ---

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<StackNavigationProp<any>>(); // ⭐ Navigation 사용

  const classData = [
    { id: 1, title: 'Vinyasa Flow', subtitle: 'Intermediate', instructor: 'Sarah K' },
    { id: 2, title: 'Deep Stretch', subtitle: 'Beginner', instructor: 'Ryan T' },
  ];
  const filterTags = ['Energy Boost', 'Deep Stretch', 'Mindful Meditate'];
  const [selectedFilter, setSelectedFilter] = useState(filterTags[0]); // useState 임포트 확인

  return (
    // ⭐ Container가 모든 내용을 감싸는 단일 루트 엘리먼트입니다.
    <Container contentContainerStyle={{ paddingBottom: 50 }}>
      {/* 1. 헤더 */}
      <Header>
        <UserInfo>
          <ProfileImagePlaceholder />
          <GreetingText>Hello, Monica</GreetingText>
        </UserInfo>
        {/* 오른쪽 아이콘 (예: 알림) 자리 */}
        <View style={{ width: 30, height: 30 }} />
      </Header>

      {/* 2. 필터 태그 */}
      <FilterContainer>
        {filterTags.map(tag => (
          <FilterTag
            key={tag}
            isSelected={selectedFilter === tag}
            onPress={() => setSelectedFilter(tag)}
          >
            <FilterText isSelected={selectedFilter === tag}>
              {tag}
            </FilterText>
          </FilterTag>
        ))}
      </FilterContainer>

      {/* 3. 섹션 제목 */}
      <SectionTitle>Find Your Inner Peace</SectionTitle>

      {/* ⭐ Move of the Week Card */}
      <TouchableOpacity
        onPress={() => navigation.navigate('MoveOfTheWeek')}
        style={{ marginBottom: 30 }}
        activeOpacity={0.9}
      >
        <View style={{
          backgroundColor: COLORS.BurntPeach,
          borderRadius: 20,
          padding: 20,
          flexDirection: 'row',
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.2,
          shadowRadius: 5,
          elevation: 5
        }}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 18, marginBottom: 5 }}>
              Move of the Week
            </Text>
            <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14 }}>
              Explore the anatomy of relaxation in 3D
            </Text>
          </View>
          <View style={{
            width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.2)',
            justifyContent: 'center', alignItems: 'center'
          }}>
            <Text style={{ fontSize: 24 }}>🧘</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* 4. 오늘의 추천 클래스 - HIDDEN */}
      {/* <PicksContainer>
        {classData.map(item => (
          <ClassCard key={item.id} onPress={() => { }}>
            <ClassImagePlaceholder />
            <ClassTitle>{item.title}</ClassTitle>
            <ClassSubtitle>{item.subtitle}</ClassSubtitle>
          </ClassCard>
        ))}
      </PicksContainer> */}

      {/* 5. 인기 강사 섹션 - HIDDEN */}
      {/* <SectionTitle style={{ fontSize: 20 }}>Popular Instructors</SectionTitle>
      <View style={{ height: 100, backgroundColor: COLORS.Eggshell, borderRadius: 10, justifyContent: 'center' }}>
        <Text style={{ padding: 15, color: COLORS.Ganache }}>Instructor List Placeholder</Text>
      </View> */}

    </Container>
  );
};

export default HomeScreen;