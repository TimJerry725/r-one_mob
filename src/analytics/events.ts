// Custom events from analytics/analytics_events.csv.
// first_open, session_start, user_engagement, app_update and app_remove are collected by Firebase automatically.
// screen_view is sent from App.tsx on every navigation change.

type TaskParams = { task_id: string };
type ChecklistItemParams = TaskParams & { item_id: string; item_type: string };
type StationParams = { station_id: string; station_name: string; work_type?: string };
type NoParams = undefined;

export type AnalyticsEventParams = {
    // Lifecycle
    app_exception: { error_message: string; screen_name?: string };
    splash_screen_visit: NoParams;

    // Auth
    loginScreen: NoParams;
    login_btn_clicked: NoParams;
    login: { method: string; user_role?: 'central' | 'field' };
    login_failure: { error_reason: string };
    forgot_password_clicked: NoParams;
    logout_button_clicked: NoParams;
    logout_function: NoParams;

    // Map
    mapScreen: NoParams;
    location_permission_granted: NoParams;
    location_permission_denied: NoParams;
    map_interaction: { interaction_type: string };
    station_pin_clicked: StationParams;
    station_card_clicked: StationParams;
    station_card_scrolled: NoParams;
    recenter_btn_clicked: NoParams;
    work_status_toggled: { from_status: string; to_status: string };
    directions_clicked: { station_id: string };

    // Bottom navigation
    map_bottom_nav_clicked: NoParams;
    work_bottom_nav_clicked: NoParams;
    rvision_bottom_nav_clicked: NoParams;
    search_bottom_nav_clicked: NoParams;
    profile_bottom_nav_clicked: NoParams;

    // Work board
    workScreen: { station_filter?: string };
    view_mode_switched: { view_mode: string };
    status_tab_clicked: { status: string };
    filter_btn_clicked: NoParams;
    filter_applied: { filter_value: string };
    group_by_station_toggled: { enabled: boolean };
    station_group_clicked: { station_name: string };
    station_filter_cleared: { station_name: string };
    task_card_clicked: TaskParams & { status?: string; priority?: string; station_name?: string };

    // Workflow
    task_accepted: TaskParams & { station_name?: string };
    task_rejected: TaskParams & { reject_reason?: string };
    task_forward_clicked: TaskParams;
    complete_task_clicked: TaskParams & { items_completed: number; items_total: number };
    submit_for_review_clicked: TaskParams & { items_completed: number; items_total: number };
    task_submit_success: TaskParams & { time_on_task_sec?: number };
    task_submit_failure: TaskParams & { error_reason: string };
    task_status_changed: TaskParams & { from_status: string; to_status: string };

    // Task details
    taskDetailScreen: TaskParams & { status?: string };
    worklist_tab_clicked: TaskParams;
    activities_tab_clicked: TaskParams;
    activity_filter_clicked: { filter_value: string };
    task_action_dropdown_clicked: TaskParams;
    task_share_clicked: TaskParams;
    comment_added: TaskParams;

    // Checklist
    checklist_item_expanded: ChecklistItemParams;
    checklist_item_completed: ChecklistItemParams;
    checklist_item_uncompleted: ChecklistItemParams;
    checklist_value_entered: ChecklistItemParams;
    three_phase_voltage_entered: TaskParams & { item_id: string; phase: string };
    safety_check_selected: TaskParams & { option: string };
    charger_condition_selected: TaskParams & { condition: string };
    photo_capture_clicked: TaskParams & { item_id: string };
    photo_uploaded: TaskParams & { item_id: string; photo_count: number };
    photo_upload_failure: TaskParams & { error_reason: string };

    // Create task
    createTaskScreen: NoParams;
    task_priority_selected: { priority: string };
    create_task_saved: { priority: string; station_name?: string };
    create_task_cancelled: NoParams;

    // Scan (r-vision)
    scanScreen: { source_screen?: string };
    camera_permission_granted: NoParams;
    camera_permission_denied: NoParams;
    qr_scan_success: { cpid: string };
    qr_scan_failure: { error_reason: string };
    enter_cp_id: { cpid: string };
    cp_id_not_found: { cpid: string };
    flash_toggled: { enabled: boolean };
    scan_help_clicked: NoParams;
    asset_details_viewed: { cpid: string; station_name?: string };

    // Profile / Search
    profileScreen: NoParams;
    theme_changed: { theme: string };
    searchScreen: NoParams;
    station_search_clicked: { query_length: number; results_count: number };

    // Notifications / Sync
    notification_receive: { notification_type: string };
    notification_open: { notification_type: string; task_id?: string };
    notification_dismiss: { notification_type: string };
    offline_mode_entered: { screen_name: string };
    offline_data_synced: { items_synced: number };
};

export type AnalyticsEventName = keyof AnalyticsEventParams;
