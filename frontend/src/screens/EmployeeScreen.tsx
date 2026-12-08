
import { useEffect, useMemo, useRef, useState } from "react";

import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    TextInput,
    View,
} from "react-native";

import { Text, IconButton, Chip, Button } from "react-native-paper";

import {
    Bell,
    Search,
    SlidersHorizontal,
    Users,
    Building2,
    UserRoundCheck,
    ChevronRight,
    BriefcaseBusiness,
    RefreshCw,
} from "lucide-react-native";

import { getEmployees } from "../services/employeeService";
import type { Employee } from "../types/employee";

const COLORS = {
    background: "#F4F6FA",
    white: "#FFFFFF",
    navy: "#172B4D",
    primary: "#3978E8",
    text: "#172B4D",
    secondary: "#7B8799",
    border: "#E9EDF3",
    blueLight: "#EAF0FF",
    green: "#13866F",
    greenLight: "#E5F5F0",
    error: "#DC2626",
};

const PAGE_SIZE = 2;


export default function EmployeeScreen() {
    const [search, setSearch] = useState("");

    const [employees, setEmployees] = useState<Employee[]>([]);
    const [nextCursor, setNextCursor] = useState<number | null>(0);
    const [hasMore, setHasMore] = useState(true);

    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const requestInProgress = useRef(false);


    // Load the first page of employees.
    const loadInitialEmployees = async () => {
        if (requestInProgress.current) return;

        requestInProgress.current = true;
        setLoading(true);
        setError(null);

        try {
            const response = await getEmployees(0, PAGE_SIZE);

            console.log("Initial API response:", response.content.length);

            setEmployees(response.content);
            setNextCursor(response.nextCursor);
            setHasMore(response.hasMore);
        } catch (err) {
            console.error("Failed to load employees:", err);
            setError("Unable to load employees. Please try again.");
        } finally {
            setLoading(false);
            requestInProgress.current = false;
        }
    };
    const loadMoreEmployees = async () => {
   
    if (requestInProgress.current) return;
    if (!hasMore || nextCursor === null) return;
    if (search.trim()) return;

        requestInProgress.current = true;
        setLoadingMore(true);

        try {
            const response = await getEmployees(nextCursor, PAGE_SIZE);
            console.log("Load more API response:", response.content.length);

            setEmployees((previousEmployees) => {
                const existingIds = new Set(
                    previousEmployees.map((employee) => employee.id)
                );

                const newEmployees = response.content.filter(
                    (employee) => !existingIds.has(employee.id)
                );

                return [...previousEmployees, ...newEmployees];
            });

            setNextCursor(response.nextCursor);
            setHasMore(response.hasMore);
        } catch (err) {
            console.error("Failed to load more employees:", err);
        } finally {
            setLoadingMore(false);
            requestInProgress.current = false;
        }
    };

    useEffect(() => {
        loadInitialEmployees();
        
    }, []);

    // Search through currently loaded employee records.
    const filteredEmployees = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return employees;

        return employees.filter(
            (employee) =>
                employee.name.toLowerCase().includes(query) ||
                employee.email.toLowerCase().includes(query) ||
                employee.department.toLowerCase().includes(query)
        );
    }, [employees, search]);

    // Calculate departments from API data.
    const departments = useMemo(
        () => new Set(employees.map((employee) => employee.department)),
        [employees]
    );

    // Refresh employee data.
    const handleRefresh = async () => {
        if (requestInProgress.current) return;

        requestInProgress.current = true;
        setRefreshing(true);
        setError(null);

        try {
            const response = await getEmployees(0, PAGE_SIZE);

            setEmployees(response.content);
            setNextCursor(response.nextCursor);
            setHasMore(response.hasMore);
        } catch (err) {
            console.error("Failed to refresh employees:", err);
            setError("Unable to refresh employees. Please try again.");
        } finally {
            setRefreshing(false);
            requestInProgress.current = false;
        }
    };

    const renderHeader = () => (
        <View>
            {/* Welcome header */}
            <View style={styles.topHeader}>
                <View style={styles.welcomeSection}>
                    <Text style={styles.dateText}>EMPLOYEE MANAGEMENT</Text>
                    <Text style={styles.welcomeTitle}>Good morning</Text>
                    <Text style={styles.welcomeSubtitle}>
                        Here's your people overview.
                    </Text>
                </View>

                <View style={styles.notificationButton}>
                    <Bell size={20} color={COLORS.navy} />
                </View>
            </View>

            {/* Workforce overview */}
            <View style={styles.workforceCard}>
                <View style={styles.workforceTop}>
                    <View>
                        <Text style={styles.workforceLabel}>LOADED EMPLOYEES</Text>
                        <Text style={styles.workforceNumber}>
                            {employees.length.toString().padStart(2, "0")}
                        </Text>
                    </View>

                    <View style={styles.workforceIcon}>
                        <Users size={24} color="#FFFFFF" />
                    </View>
                </View>

                <View style={styles.workforceDivider} />

                <View style={styles.workforceBottom}>
                    <Text style={styles.workforceDescription}>
                        Employee records currently loaded
                    </Text>

                    <View style={styles.activeIndicator}>
                        <View style={styles.activeDot} />
                        <Text style={styles.activeText}>Live directory</Text>
                    </View>
                </View>
            </View>

            {/* Statistics */}
            <View style={styles.statsRow}>
                <View style={styles.statCard}>
                    <View
                        style={[
                            styles.statIcon,
                            { backgroundColor: COLORS.blueLight },
                        ]}
                    >
                        <Building2 size={20} color={COLORS.primary} />
                    </View>

                    <Text style={styles.statNumber}>{departments.size}</Text>
                    <Text style={styles.statLabel}>Departments</Text>
                </View>

                <View style={styles.statCard}>
                    <View
                        style={[
                            styles.statIcon,
                            { backgroundColor: COLORS.greenLight },
                        ]}
                    >
                        <UserRoundCheck size={20} color={COLORS.green} />
                    </View>

                    <Text style={styles.statNumber}>{employees.length}</Text>
                    <Text style={styles.statLabel}>Loaded records</Text>
                </View>
            </View>

            {/* Directory heading */}
            <View style={styles.directoryHeader}>
                <View>
                    <Text style={styles.sectionTitle}>People directory</Text>
                    <Text style={styles.sectionSubtitle}>
                        Browse your team members
                    </Text>
                </View>

                <View style={styles.recordBadge}>
                    <Text style={styles.recordBadgeText}>
                        {filteredEmployees.length} records
                    </Text>
                </View>
            </View>

            {/* Search */}
            <View style={styles.searchRow}>
                <View style={styles.searchBox}>
                    <Search size={19} color={COLORS.secondary} />

                    <TextInput
                        value={search}
                        onChangeText={setSearch}
                        placeholder="Find an employee..."
                        placeholderTextColor="#9AA5B5"
                        style={styles.searchInput}
                        returnKeyType="search"
                        autoCorrect={false}
                        autoCapitalize="none"
                        blurOnSubmit={false}
                    />

                    {search.length > 0 && (
                        <IconButton
                            icon="close"
                            size={17}
                            onPress={() => setSearch("")}
                            style={styles.clearButton}
                        />
                    )}
                </View>

                <View style={styles.filterButton}>
                    <SlidersHorizontal size={20} color={COLORS.primary} />
                </View>
            </View>

            {/* List heading */}
            <View style={styles.listHeading}>
                <BriefcaseBusiness size={17} color={COLORS.primary} />
                <Text style={styles.listHeadingText}>Team members</Text>
            </View>
        </View>
    );

    // Employee card.
    const renderEmployee = ({ item }: { item: Employee }) => {
        const initials = item.name
            .split(" ")
            .map((part) => part.charAt(0))
            .join("")
            .slice(0, 2)
            .toUpperCase();

        return (
            <View style={styles.employeeCard}>
                <View style={styles.employeeMain}>
                    <View style={styles.employeeAvatar}>
                        <Text style={styles.avatarText}>{initials}</Text>
                    </View>

                    <View style={styles.employeeDetails}>
                        <Text style={styles.employeeName}>{item.name}</Text>
                        <Text style={styles.employeeEmail}>{item.email}</Text>
                    </View>

                    <ChevronRight size={19} color="#A0AABB" />
                </View>

                <View style={styles.employeeDivider} />

                <View style={styles.employeeFooter}>
                    <Chip
                        compact
                        style={styles.departmentChip}
                        textStyle={styles.departmentChipText}
                    >
                        {item.department}
                    </Chip>

                    <View style={styles.salaryContainer}>
                        <Text style={styles.salaryLabel}>SALARY</Text>
                        <Text style={styles.salaryValue}>
                            ₹{item.salary.toLocaleString("en-IN")}
                        </Text>
                    </View>
                </View>
            </View>
        );
    };

    // Initial loading state.
    if (loading) {
        return (
            <View style={styles.centerState}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.stateTitle}>Loading employees</Text>
                <Text style={styles.stateSubtitle}>
                    Fetching your employee directory...
                </Text>
            </View>
        );
    }

    // Initial API error state.
    if (error && employees.length === 0) {
        return (
            <View style={styles.centerState}>
                <View style={styles.errorIcon}>
                    <RefreshCw size={25} color={COLORS.error} />
                </View>

                <Text style={styles.stateTitle}>Something went wrong</Text>
                <Text style={styles.stateSubtitle}>{error}</Text>

                <Button
                    mode="contained"
                    onPress={loadInitialEmployees}
                    style={styles.retryButton}
                    buttonColor={COLORS.primary}
                >
                    Try again
                </Button>
            </View>
        );
    }

   
    return (
        <View style={styles.screen}>
            <FlatList
                data={filteredEmployees}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderEmployee}
                ListHeaderComponent={renderHeader()}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <View style={styles.emptyIcon}>
                            <Search size={24} color={COLORS.secondary} />
                        </View>

                        <Text style={styles.emptyTitle}>
                            {employees.length === 0
                                ? "No employees available"
                                : "No employees found"}
                        </Text>

                        <Text style={styles.emptySubtitle}>
                            {employees.length === 0
                                ? "There are currently no employee records."
                                : "Try a different name, email or department."}
                        </Text>
                    </View>
                }
                ListFooterComponent={
                    loadingMore ? (
                        <View style={styles.footerLoader}>
                            <ActivityIndicator size="small" color={COLORS.primary} />
                            <Text style={styles.footerText}>
                                Loading more employees...
                            </Text>
                        </View>
                    ) : undefined
                }
                onEndReached={loadMoreEmployees}
                onEndReachedThreshold={0.4}
                refreshing={refreshing}
                onRefresh={handleRefresh}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                keyboardShouldPersistTaps="always"
                keyboardDismissMode="none"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    listContent: {
        paddingHorizontal: 20,
        paddingTop: 14,
        paddingBottom: 32,
        flexGrow: 1,
    },

    topHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
    },

    welcomeSection: {
        flex: 1,
    },

    dateText: {
        color: COLORS.secondary,
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 1.3,
    },

    welcomeTitle: {
        color: COLORS.navy,
        fontSize: 25,
        fontWeight: "800",
        marginTop: 6,
    },

    welcomeSubtitle: {
        color: COLORS.secondary,
        fontSize: 13,
        marginTop: 4,
    },

    notificationButton: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.border,
        alignItems: "center",
        justifyContent: "center",
    },

    workforceCard: {
        backgroundColor: COLORS.navy,
        borderRadius: 20,
        padding: 20,
        marginBottom: 14,
    },

    workforceTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    workforceLabel: {
        color: "#B8C8DF",
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 1.1,
    },

    workforceNumber: {
        color: COLORS.white,
        fontSize: 36,
        fontWeight: "800",
        marginTop: 7,
    },

    workforceIcon: {
        width: 48,
        height: 48,
        borderRadius: 15,
        backgroundColor: "#30496E",
        alignItems: "center",
        justifyContent: "center",
    },

    workforceDivider: {
        height: 1,
        backgroundColor: "#344967",
        marginVertical: 15,
    },

    workforceBottom: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 8,
    },

    workforceDescription: {
        color: "#B8C8DF",
        fontSize: 11,
    },

    activeIndicator: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },

    activeDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: "#4DD4A8",
    },

    activeText: {
        color: "#D6E6F8",
        fontSize: 11,
        fontWeight: "600",
    },

    statsRow: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 27,
    },

    statCard: {
        flex: 1,
        backgroundColor: COLORS.white,
        borderRadius: 17,
        padding: 15,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    statIcon: {
        width: 38,
        height: 38,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },

    statNumber: {
        color: COLORS.navy,
        fontSize: 23,
        fontWeight: "800",
    },

    statLabel: {
        color: COLORS.secondary,
        fontSize: 11,
        marginTop: 4,
    },

    directoryHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15,
    },

    sectionTitle: {
        color: COLORS.navy,
        fontSize: 19,
        fontWeight: "800",
    },

    sectionSubtitle: {
        color: COLORS.secondary,
        fontSize: 12,
        marginTop: 4,
    },

    recordBadge: {
        backgroundColor: COLORS.blueLight,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 7,
    },

    recordBadgeText: {
        color: COLORS.primary,
        fontSize: 10,
        fontWeight: "700",
    },

    searchRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 22,
    },

    searchBox: {
        flex: 1,
        height: 49,
        backgroundColor: COLORS.white,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 13,
    },

    searchInput: {
        flex: 1,
        color: COLORS.text,
        fontSize: 13,
        paddingVertical: 0,
        marginLeft: 9,
    },

    clearButton: {
        margin: 0,
    },

    filterButton: {
        width: 49,
        height: 49,
        backgroundColor: COLORS.white,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
        alignItems: "center",
        justifyContent: "center",
    },

    listHeading: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginBottom: 12,
    },

    listHeadingText: {
        color: COLORS.navy,
        fontSize: 14,
        fontWeight: "700",
    },

    employeeCard: {
        backgroundColor: COLORS.white,
        borderRadius: 17,
        padding: 15,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    employeeMain: {
        flexDirection: "row",
        alignItems: "center",
    },

    employeeAvatar: {
        width: 46,
        height: 46,
        borderRadius: 15,
        backgroundColor: COLORS.blueLight,
        alignItems: "center",
        justifyContent: "center",
    },

    avatarText: {
        color: COLORS.primary,
        fontSize: 14,
        fontWeight: "800",
    },

    employeeDetails: {
        flex: 1,
        marginLeft: 12,
        marginRight: 8,
    },

    employeeName: {
        color: COLORS.navy,
        fontSize: 14,
        fontWeight: "700",
    },

    employeeEmail: {
        color: COLORS.secondary,
        fontSize: 11,
        marginTop: 4,
    },

    employeeDivider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: 13,
    },

    employeeFooter: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    departmentChip: {
        backgroundColor: COLORS.blueLight,
    },

    departmentChipText: {
        color: COLORS.primary,
        fontSize: 10,
        fontWeight: "700",
    },

    salaryContainer: {
        alignItems: "flex-end",
    },

    salaryLabel: {
        color: COLORS.secondary,
        fontSize: 9,
        letterSpacing: 0.8,
        fontWeight: "700",
    },

    salaryValue: {
        color: COLORS.navy,
        fontSize: 15,
        fontWeight: "800",
        marginTop: 3,
    },

    emptyState: {
        alignItems: "center",
        paddingTop: 40,
        paddingHorizontal: 20,
    },

    emptyIcon: {
        width: 54,
        height: 54,
        borderRadius: 18,
        backgroundColor: "#E9EDF4",
        alignItems: "center",
        justifyContent: "center",
    },

    emptyTitle: {
        color: COLORS.navy,
        fontSize: 15,
        fontWeight: "700",
        marginTop: 13,
    },

    emptySubtitle: {
        color: COLORS.secondary,
        fontSize: 12,
        textAlign: "center",
        marginTop: 6,
    },

    centerState: {
        flex: 1,
        backgroundColor: COLORS.background,
        alignItems: "center",
        justifyContent: "center",
        padding: 28,
    },

    stateTitle: {
        color: COLORS.navy,
        fontSize: 18,
        fontWeight: "800",
        marginTop: 16,
        textAlign: "center",
    },

    stateSubtitle: {
        color: COLORS.secondary,
        fontSize: 13,
        marginTop: 8,
        textAlign: "center",
        lineHeight: 20,
    },

    errorIcon: {
        width: 58,
        height: 58,
        borderRadius: 18,
        backgroundColor: "#FEECEC",
        alignItems: "center",
        justifyContent: "center",
    },

    retryButton: {
        marginTop: 20,
        borderRadius: 10,
    },

    footerLoader: {
        alignItems: "center",
        paddingVertical: 20,
        gap: 8,
    },

    footerText: {
        color: COLORS.secondary,
        fontSize: 12,
    },
});
