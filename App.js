import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Modal,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

const initialTasks = [
  {
    id: '1',
    title: 'Complete App Architecture',
    description: 'Develop the application structure.',
    priority: 'High',
    completed: true
  },
  {
    id: '2',
    title: 'Design Reusable Components',
    description: 'Create reusable UI components.',
    priority: 'Medium',
    completed: false
  },
  {
    id: '3',
    title: 'Test Application Screens',
    description: 'Test all application screens.',
    priority: 'Low',
    completed: false
  }
];

const initialProjects = [
  {
    id: '1',
    title: 'MEGSYRA Intern Companion App',
    description:
      'A mobile platform for interns to view tasks, requirements, deadlines and announcements.'
  },
  {
    id: '2',
    title: 'Field & Operations App',
    description:
      'An application for recording field activities and tracking operational progress.'
  },
  {
    id: '3',
    title: 'AI-Powered Student Productivity App',
    description:
      'A productivity application for planning tasks and tracking progress.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [tasks, setTasks] = useState(initialTasks);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskPriority, setTaskPriority] = useState('Medium');
  const [formError, setFormError] = useState('');

  const completedTasks = tasks.filter(
    task => task.completed
  ).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  // Open the Add Task form
  const openAddForm = () => {
    setEditingId(null);
    setTaskTitle('');
    setTaskDescription('');
    setTaskPriority('Medium');
    setFormError('');
    setModalVisible(true);
  };

  // Open the Edit Task form
  const openEditForm = (task) => {
    setEditingId(task.id);
    setTaskTitle(task.title);
    setTaskDescription(task.description);
    setTaskPriority(task.priority);
    setFormError('');
    setModalVisible(true);
  };

  // Add or Update a Task
  const saveTask = () => {
    if (!taskTitle.trim()) {
      setFormError('Please enter a task title.');
      return;
    }

    if (!taskDescription.trim()) {
      setFormError('Please enter a task description.');
      return;
    }

    if (editingId) {
      setTasks(previousTasks =>
        previousTasks.map(task =>
          task.id === editingId
            ? {
                ...task,
                title: taskTitle.trim(),
                description: taskDescription.trim(),
                priority: taskPriority
              }
            : task
        )
      );
    } else {
      const newTask = {
        id: Date.now().toString(),
        title: taskTitle.trim(),
        description: taskDescription.trim(),
        priority: taskPriority,
        completed: false
      };

      setTasks(previousTasks => [
        ...previousTasks,
        newTask
      ]);
    }

    setModalVisible(false);
    setEditingId(null);
    setTaskTitle('');
    setTaskDescription('');
    setTaskPriority('Medium');
    setFormError('');
  };

  // Delete Task immediately
  const deleteTask = (id) => {
    setTasks(previousTasks =>
      previousTasks.filter(task => task.id !== id)
    );

    if (editingId === id) {
      setModalVisible(false);
      setEditingId(null);
    }
  };

  // Mark task as completed or pending
  const toggleTask = (id) => {
    setTasks(previousTasks =>
      previousTasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Header component
  const Header = ({ title, subtitle }) => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
      <Text style={styles.headerSubtitle}>{subtitle}</Text>
    </View>
  );

  // Home screen
  const HomeScreen = () => (
    <ScrollView
      style={styles.screen}
      showsVerticalScrollIndicator={false}
    >
      <Header
        title="Dashboard"
        subtitle="MEGSYRA INTERN COMPANION"
      />

      <Text style={styles.welcome}>
        Hello, Akash !
      </Text>

      <Text style={styles.welcomeSub}>
        Welcome to your MEGSYRA workspace.
      </Text>

      <TouchableOpacity
        style={styles.infoCard}
        onPress={() => setActiveTab('Tasks')}
      >
        <Text style={styles.cardTitle}>My Tasks</Text>
        <Text style={styles.cardDescription}>
          {completedTasks} of {tasks.length} tasks completed
        </Text>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%` }
            ]}
          />
        </View>

        <Text style={styles.progressText}>
          {progress}% completed
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.infoCard}
        onPress={() => setActiveTab('Projects')}
      >
        <Text style={styles.cardTitle}>My Projects</Text>
        <Text style={styles.cardDescription}>
          Track your internship projects.
        </Text>
      </TouchableOpacity>

      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>
          Announcements
        </Text>
        <Text style={styles.cardDescription}>
          Stay updated with important news.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.infoCard}
        onPress={() => setActiveTab('Tasks')}
      >
        <Text style={styles.cardTitle}>
          Intern Dashboard
        </Text>
        <Text style={styles.cardDescription}>
          View assigned tasks and track project progress.
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );

  // Tasks screen
  const TasksScreen = () => (
    <ScrollView
      style={styles.screen}
      showsVerticalScrollIndicator={false}
    >
      <Header
        title="My Tasks"
        subtitle="Manage your internship activities"
      />

      <View style={styles.progressCard}>
        <Text style={styles.cardTitle}>
          Task Progress
        </Text>

        <Text style={styles.bigProgress}>
          {progress}%
        </Text>

        <Text style={styles.cardDescription}>
          {completedTasks} completed / {tasks.length} total tasks
        </Text>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%` }
            ]}
          />
        </View>
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={openAddForm}
      >
        <Text style={styles.buttonText}>
          + Add New Task
        </Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>
        All Tasks ({tasks.length})
      </Text>

      {tasks.length === 0 ? (
        <View style={styles.infoCard}>
          <Text style={styles.cardDescription}>
            No tasks available. Add your first task!
          </Text>
        </View>
      ) : (
        tasks.map(task => (
          <View key={task.id} style={styles.taskCard}>
            <TouchableOpacity
              style={styles.taskHeading}
              onPress={() => toggleTask(task.id)}
            >
              <Text style={styles.checkText}>
                {task.completed ? '☑' : '☐'}
              </Text>

              <Text style={styles.taskTitle}>
                {task.title}
              </Text>
            </TouchableOpacity>

            <Text style={styles.taskDescription}>
              {task.description}
            </Text>

            <Text style={styles.priorityText}>
              Priority: {task.priority}
            </Text>

            <Text
              style={[
                styles.statusText,
                {
                  color: task.completed
                    ? '#159957'
                    : '#E87520'
                }
              ]}
            >
              {task.completed ? 'Completed' : 'Pending'}
            </Text>

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => openEditForm(task)}
              >
                <Text style={styles.buttonText}>
                  Edit
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteTask(task.id)}
              >
                <Text style={styles.buttonText}>
                  Delete
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}

      <View style={{ height: 20 }} />
    </ScrollView>
  );

  // Projects screen
  const ProjectsScreen = () => (
    <ScrollView style={styles.screen}>
      <Header
        title="My Projects"
        subtitle="Track your internship projects"
      />

      {initialProjects.map(project => (
        <View key={project.id} style={styles.infoCard}>
          <Text style={styles.cardTitle}>
            {project.title}
          </Text>

          <Text style={styles.cardDescription}>
            {project.description}
          </Text>

          <Text style={styles.projectStatus}>
            Project Status: In Progress
          </Text>
        </View>
      ))}
    </ScrollView>
  );

  // Profile screen
  const ProfileScreen = () => (
    <ScrollView style={styles.screen}>
      <Header
        title="My Profile"
        subtitle="Intern information"
      />

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>

        <Text style={styles.profileName}>
          Akash
        </Text>

        <Text style={styles.cardDescription}>
          MEGSYRA Intern
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>
          Personal Information
        </Text>

        <Text style={styles.cardDescription}>
          Name: Akash
        </Text>

        <Text style={styles.cardDescription}>
          Department: EEE
        </Text>

        <Text style={styles.cardDescription}>
          College: Dhanalakshmi College of Engineering
        </Text>

        <Text style={styles.cardDescription}>
          Domain: App Development
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>
          Internship Details
        </Text>

        <Text style={styles.cardDescription}>
          Domain: App Development
        </Text>

        <Text style={styles.cardDescription}>
          Domain ID: 26T-M2-AD
        </Text>
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#203E86"
        barStyle="light-content"
      />

      {activeTab === 'Home' && <HomeScreen />}
      {activeTab === 'Tasks' && <TasksScreen />}
      {activeTab === 'Projects' && <ProjectsScreen />}
      {activeTab === 'Profile' && <ProfileScreen />}

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {[
          { name: 'Home', icon: '⌂' },
          { name: 'Tasks', icon: '✓' },
          { name: 'Projects', icon: '▣' },
          { name: 'Profile', icon: '●' }
        ].map(item => (
          <TouchableOpacity
            key={item.name}
            style={styles.navItem}
            onPress={() => setActiveTab(item.name)}
          >
            <Text
              style={[
                styles.navIcon,
                activeTab === item.name && styles.activeNav
              ]}
            >
              {item.icon}
            </Text>

            <Text
              style={[
                styles.navText,
                activeTab === item.name && styles.activeNav
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Add and Edit Task Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalBackground}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.modalScroll}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>
                {editingId ? 'Edit Task' : 'Add New Task'}
              </Text>

              <Text style={styles.inputLabel}>
                Task Title
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter task title"
                value={taskTitle}
                onChangeText={setTaskTitle}
              />

              <Text style={styles.inputLabel}>
                Task Description
              </Text>

              <TextInput
                style={[styles.input, styles.descriptionInput]}
                placeholder="Enter task description"
                value={taskDescription}
                onChangeText={setTaskDescription}
                multiline
              />

              <Text style={styles.inputLabel}>
                Task Priority
              </Text>

              <View style={styles.priorityRow}>
                {['Low', 'Medium', 'High'].map(priority => (
                  <TouchableOpacity
                    key={priority}
                    style={[
                      styles.priorityButton,
                      taskPriority === priority &&
                        styles.selectedPriority
                    ]}
                    onPress={() => setTaskPriority(priority)}
                  >
                    <Text
                      style={[
                        styles.priorityButtonText,
                        taskPriority === priority &&
                          styles.selectedPriorityText
                      ]}
                    >
                      {priority}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {formError !== '' && (
                <Text style={styles.errorText}>
                  {formError}
                </Text>
              )}

              <TouchableOpacity
                style={styles.saveButton}
                onPress={saveTask}
              >
                <Text style={styles.buttonText}>
                  {editingId ? 'Update Task' : 'Add Task'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setModalVisible(false);
                  setFormError('');
                }}
              >
                <Text style={styles.cancelText}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F3FA'
  },

  screen: {
    flex: 1,
    padding: 20
  },

  header: {
    backgroundColor: '#203E86',
    padding: 25,
    borderRadius: 18,
    marginBottom: 25
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold'
  },

  headerSubtitle: {
    color: '#E1E8FA',
    fontSize: 14,
    marginTop: 8
  },

  welcome: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1E3262',
    marginBottom: 12
  },

  welcomeSub: {
    color: '#778092',
    fontSize: 16,
    marginBottom: 25
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 17,
    marginBottom: 18
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#203E86',
    marginBottom: 12
  },

  cardDescription: {
    fontSize: 16,
    color: '#778092',
    lineHeight: 24,
    marginBottom: 8
  },

  progressCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 17,
    marginBottom: 20
  },

  bigProgress: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#203E86',
    marginVertical: 8
  },

  progressBackground: {
    height: 12,
    backgroundColor: '#E1E7F0',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 12
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#159957',
    borderRadius: 10
  },

  progressText: {
    color: '#203E86',
    marginTop: 8,
    fontWeight: 'bold'
  },

  addButton: {
    backgroundColor: '#2463DC',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 22
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  },

  sectionTitle: {
    fontSize: 23,
    color: '#203E86',
    fontWeight: 'bold',
    marginBottom: 18
  },

  taskCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 17,
    marginBottom: 18
  },

  taskHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12
  },

  checkText: {
    color: '#203E86',
    fontSize: 25,
    marginRight: 8
  },

  taskTitle: {
    color: '#203E86',
    fontWeight: 'bold',
    fontSize: 19,
    flex: 1
  },

  taskDescription: {
    color: '#778092',
    fontSize: 16,
    marginBottom: 15
  },

  priorityText: {
    color: '#4E596B',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12
  },

  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 20
  },

  actionRow: {
    flexDirection: 'row',
    gap: 12
  },

  editButton: {
    flex: 1,
    backgroundColor: '#2463DC',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center'
  },

  deleteButton: {
    flex: 1,
    backgroundColor: '#E32227',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center'
  },

  projectStatus: {
    color: '#159957',
    fontWeight: 'bold',
    marginTop: 10
  },

  bottomNav: {
    height: 75,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E1E5ED'
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },

  navIcon: {
    fontSize: 24,
    color: '#778092',
    marginBottom: 3
  },

  navText: {
    fontSize: 14,
    color: '#778092'
  },

  activeNav: {
    color: '#2463DC',
    fontWeight: 'bold'
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    padding: 25,
    borderRadius: 17,
    marginBottom: 18
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: '#203E86',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15
  },

  avatarText: {
    fontSize: 35,
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#203E86',
    marginBottom: 8
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: 18
  },

  modalScroll: {
    flexGrow: 1,
    justifyContent: 'center'
  },

  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 23
  },

  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#203E86',
    marginBottom: 22
  },

  inputLabel: {
    fontSize: 15,
    fontWeight: 'bold'
