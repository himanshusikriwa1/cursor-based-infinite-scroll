
package com.learning.infinite_scroll.employee;

import java.util.List;

public class EmployeePageResponse {

    private List<Employee> content;
    private Long nextCursor;
    private boolean hasMore;

    public EmployeePageResponse(
            List<Employee> content,
            Long nextCursor,
            boolean hasMore
    ) {
        this.content = content;
        this.nextCursor = nextCursor;
        this.hasMore = hasMore;
    }

    public List<Employee> getContent() {
        return content;
    }

    public Long getNextCursor() {
        return nextCursor;
    }

    public boolean isHasMore() {
        return hasMore;
    }
}
