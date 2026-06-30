// src/screens/HistoryScreen.js
import React, { useState, useCallback } from 'react';
import { 
  View, 
  StyleSheet, 
  FlatList, 
  Alert, 
  StatusBar,
  Keyboard,
  Platform
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, SPACING } from '../constants/theme';
import { getReports, deleteReport } from '../storage/reportStorage';
import AppHeader from '../components/AppHeader';
import SearchBar from '../components/SearchBar';
import ReportCard from '../components/ReportCard';
import EmptyState from '../components/EmptyState';

export const HistoryScreen = ({ navigation }) => {
  const [reports, setReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredReports, setFilteredReports] = useState([]);

  // Fetch reports on focus
  const loadReports = async () => {
    const fetchedReports = await getReports();
    setReports(fetchedReports);
    filterData(fetchedReports, searchQuery);
  };

  useFocusEffect(
    useCallback(() => {
      loadReports();
    }, [searchQuery])
  );

  // Search logic
  const filterData = (dataList, query) => {
    if (!query.trim()) {
      setFilteredReports(dataList);
      return;
    }
    const filtered = dataList.filter((item) => 
      item.idea.toLowerCase().includes(query.toLowerCase()) ||
      item.industry.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredReports(filtered);
  };

  const handleSearch = (text) => {
    setSearchQuery(text);
    filterData(reports, text);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setFilteredReports(reports);
    Keyboard.dismiss();
  };

  // Delete evaluation report
  const handleDelete = (id) => {
    Alert.alert(
      'Delete Report',
      'Are you sure you want to delete this evaluation report? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive', 
          onPress: async () => {
            const success = await deleteReport(id);
            if (success) {
              loadReports();
            } else {
              Alert.alert('Error', 'Failed to delete the report. Please try again.');
            }
          } 
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <AppHeader title="Saved Reports" showBackButton={true} />
      
      {/* Search Header Container */}
      <View style={styles.searchContainer}>
        <SearchBar 
          value={searchQuery}
          onChangeText={handleSearch}
          onClear={handleClearSearch}
        />
      </View>

      {/* Reports List */}
      <FlatList
        style={styles.flatList}
        data={filteredReports}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ReportCard
            report={item}
            onPress={() => navigation.navigate('Details', { report: item })}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          searchQuery ? (
            <EmptyState
              title="No Results Found"
              description={`We couldn't find any reports matching "${searchQuery}". Try searching for another keyword.`}
              iconName="search"
            />
          ) : (
            <EmptyState
              title="No Saved Reports"
              description="You haven't saved any startup idea evaluations yet. Start by validating a new idea!"
              iconName="bookmark-outline"
              actionTitle="Validate Idea Now"
              onAction={() => navigation.navigate('Submission')}
            />
          )
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    ...Platform.select({
      web: {
        height: '100vh',
        maxHeight: '100vh',
      },
    }),
  },
  flatList: {
    flex: 1,
    ...Platform.select({
      web: {
        overflowY: 'auto',
      },
    }),
  },
  searchContainer: {
    padding: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  listContent: {
    padding: SPACING.lg,
    flexGrow: 1,
  },
});

export default HistoryScreen;
